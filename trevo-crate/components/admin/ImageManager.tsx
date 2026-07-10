"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUp, ArrowDown, Trash2, Upload } from "lucide-react";

type ExistingImage = { id: string; url: string; alt: string; is_primary: boolean };
type NewImage = { tempId: string; file: File; previewUrl: string; alt: string };

export function ImageManager({
  initialImages,
  productTitle,
}: {
  initialImages: ExistingImage[];
  productTitle: string;
}) {
  const [existing, setExisting] = useState(initialImages);
  const [deletedIds, setDeletedIds] = useState<string[]>([]);
  const [newImages, setNewImages] = useState<NewImage[]>([]);
  const [primaryId, setPrimaryId] = useState<string | null>(
    initialImages.find((i) => i.is_primary)?.id ?? initialImages[0]?.id ?? null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hiddenFileInputRef = useRef<HTMLInputElement>(null);

  function syncHiddenFileInput(files: NewImage[]) {
    const dt = new DataTransfer();
    files.forEach((f) => dt.items.add(f.file));
    if (hiddenFileInputRef.current) hiddenFileInputRef.current.files = dt.files;
  }

  function addFiles(fileList: FileList | null) {
    if (!fileList) return;
    const added = Array.from(fileList).map((file) => ({
      tempId: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
      file,
      previewUrl: URL.createObjectURL(file),
      alt: `${productTitle} photo`,
    }));
    const next = [...newImages, ...added];
    setNewImages(next);
    syncHiddenFileInput(next);
  }

  function removeNewImage(tempId: string) {
    const next = newImages.filter((f) => f.tempId !== tempId);
    setNewImages(next);
    syncHiddenFileInput(next);
  }

  function moveExisting(index: number, direction: -1 | 1) {
    const next = [...existing];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setExisting(next);
  }

  function removeExisting(id: string) {
    setExisting(existing.filter((img) => img.id !== id));
    setDeletedIds([...deletedIds, id]);
    if (primaryId === id) {
      const remaining = existing.filter((img) => img.id !== id);
      setPrimaryId(remaining[0]?.id ?? null);
    }
  }

  return (
    <div>
      <input
        ref={hiddenFileInputRef}
        type="file"
        name="new_images"
        multiple
        accept="image/*"
        className="hidden"
      />
      {deletedIds.map((id) => (
        <input key={id} type="hidden" name="delete_image_ids" value={id} />
      ))}
      <input type="hidden" name="primary_image_id" value={primaryId ?? ""} />

      <label
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          addFiles(e.dataTransfer.files);
        }}
        className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-charcoal/30 p-6 text-center hover:border-brand"
      >
        <Upload className="h-6 w-6 text-charcoal" aria-hidden="true" />
        <span className="font-body text-sm text-charcoal">
          Drag images here, or click to browse
        </span>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />
      </label>

      {(existing.length > 0 || newImages.length > 0) && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {existing.map((img, i) => (
            <div key={img.id} className="flex gap-3 rounded border border-smoke p-3">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded bg-smoke">
                <Image src={img.url} alt={img.alt} fill sizes="80px" className="object-cover" />
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  name={`alt_${img.id}`}
                  defaultValue={img.alt}
                  aria-label="Alt text"
                  className="w-full rounded border border-charcoal/20 px-2 py-1 font-body text-xs text-ink"
                />
                <input type="hidden" name="existing_image_ids" value={img.id} />
                <div className="mt-2 flex items-center gap-3">
                  <label className="flex items-center gap-1 font-body text-xs text-charcoal">
                    <input
                      type="radio"
                      checked={primaryId === img.id}
                      onChange={() => setPrimaryId(img.id)}
                    />
                    Primary
                  </label>
                  <button
                    type="button"
                    onClick={() => moveExisting(i, -1)}
                    disabled={i === 0}
                    aria-label="Move up"
                    className="text-charcoal disabled:opacity-30"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveExisting(i, 1)}
                    disabled={i === existing.length - 1}
                    aria-label="Move down"
                    className="text-charcoal disabled:opacity-30"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeExisting(img.id)}
                    aria-label="Delete image"
                    className="ml-auto text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {newImages.map((img) => (
            <div key={img.tempId} className="flex gap-3 rounded border border-smoke p-3">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded bg-smoke">
                <Image src={img.previewUrl} alt="" fill sizes="80px" className="object-cover" />
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  name="new_image_alts"
                  defaultValue={img.alt}
                  aria-label="Alt text"
                  className="w-full rounded border border-charcoal/20 px-2 py-1 font-body text-xs text-ink"
                />
                <p className="mt-2 font-body text-xs text-brand">New — saved on submit</p>
                <button
                  type="button"
                  onClick={() => removeNewImage(img.tempId)}
                  className="mt-1 text-xs text-red-700"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
