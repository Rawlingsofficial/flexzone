from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
from reportlab.lib import colors
import os

# Output file
os.makedirs('output', exist_ok=True)
file_name = "output/PROJECT_COMPLETION_QUANTIVO_FIXED.pdf"

# Quantivo Colors
QUANTIVO_DARK = colors.HexColor("#5d0502")
QUANTIVO_PRIMARY = colors.HexColor("#e14e00")
QUANTIVO_LIGHT = colors.HexColor("#ff7b42")
QUANTIVO_GRAY = colors.HexColor("#6c757d")
QUANTIVO_DARK_GRAY = colors.HexColor("#343a40")
QUANTIVO_WHITE = colors.white
QUANTIVO_BG_LIGHT = colors.HexColor("#f8f9fa")

# Top & Bottom decoration (simulated gradient)
def draw_top_bottom(canvas, doc):
    canvas.saveState()
    width, height = doc.pagesize

    # Top: dark + primary
    canvas.setFillColor(QUANTIVO_DARK)
    canvas.rect(0, height - 50, width, 25, fill=1, stroke=0)
    canvas.setFillColor(QUANTIVO_PRIMARY)
    canvas.rect(0, height - 25, width, 25, fill=1, stroke=0)

    # Bottom: primary + light
    canvas.setFillColor(QUANTIVO_PRIMARY)
    canvas.rect(0, 0, width, 10, fill=1, stroke=0)
    canvas.setFillColor(QUANTIVO_LIGHT)
    canvas.rect(0, 10, width, 10, fill=1, stroke=0)

    # Page number
    canvas.setFont('Helvetica', 8)
    canvas.setFillColor(QUANTIVO_GRAY)
    canvas.drawRightString(width - 40, 5, f"Page {doc.page}")
    canvas.restoreState()

# Document setup
doc = SimpleDocTemplate(
    file_name,
    pagesize=A4,
    rightMargin=50,
    leftMargin=50,
    topMargin=80,
    bottomMargin=50
)

# Styles
styles = getSampleStyleSheet()

title_style = ParagraphStyle(
    'Title', parent=styles['Title'], fontName='Helvetica-Bold',
    fontSize=24, alignment=TA_CENTER, textColor=QUANTIVO_DARK, spaceAfter=12
)
subtitle_style = ParagraphStyle(
    'Subtitle', parent=styles['Heading2'], fontName='Helvetica',
    fontSize=11, alignment=TA_CENTER, textColor=QUANTIVO_GRAY, spaceAfter=20
)
section_style = ParagraphStyle(
    'Section', parent=styles['Heading2'], fontName='Helvetica-Bold',
    fontSize=14, textColor=QUANTIVO_DARK, backColor=QUANTIVO_BG_LIGHT,
    leftIndent=5, rightIndent=5, spaceBefore=20, spaceAfter=10, borderPadding=5
)
normal_style = ParagraphStyle(
    'Normal', parent=styles['Normal'], fontName='Helvetica', fontSize=10,
    textColor=colors.black, alignment=TA_JUSTIFY, leading=14, spaceAfter=6
)
highlight_style = ParagraphStyle(
    'Highlight', parent=styles['Normal'], fontName='Helvetica-Bold',
    fontSize=10, textColor=QUANTIVO_PRIMARY, alignment=TA_JUSTIFY,
    leading=14, spaceAfter=6
)
bullet_style = ParagraphStyle(
    'Bullet', parent=styles['Normal'], fontName='Helvetica', fontSize=10,
    textColor=colors.black, leftIndent=20, bulletIndent=0, leading=14, spaceAfter=4
)

# Build story
story = []

# Title
story.append(Spacer(1, 20))
story.append(Paragraph("PROJECT COMPLETION & HANDSHAKE AGREEMENT", title_style))
story.append(Paragraph(
    "Date: January 19, 2026 | Project Duration: One Week (Sunday, January 12 to Sunday, January 19)",
    subtitle_style
))

# Project info table
project_table_data = [
    ["Project:", "Elvisco De Interstate LLC Official Website Development"],
    ["Client:", "Elvisco De Interstate LLC"],
    ["Vendor:", "Quantivo Inc. Ltd."],
    ["Status:", Paragraph('<font color="#2e8b57">COMPLETED ON TIME & ON SCOPE</font>', normal_style)]
]
project_table = Table(project_table_data, colWidths=[120, doc.width-120])
project_table.setStyle(TableStyle([
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('FONT', (0,0), (0,-1), 'Helvetica-Bold'),
    ('TEXTCOLOR', (1,0), (1,-1), colors.black),
    ('ALIGN', (0,0), (-1,-1), 'LEFT'),
    ('BOTTOMPADDING', (0,0), (-1,-1), 6),
]))
story.append(project_table)
story.append(Spacer(1, 15))

# Section 1
story.append(Paragraph("1. Project Completion Statement", section_style))
story.append(Paragraph(
    "This document certifies the successful completion of the One-Week Sprint Development Project "
    "for Elvisco De Interstate LLC, executed by Quantivo Inc. Ltd. from Sunday, January 12, 2026, "
    "to Sunday, January 19, 2026.", normal_style
))
story.append(Paragraph(
    "All project objectives for the agreed-upon scope—a professional front-end website with lead "
    "generation capability—have been met and delivered. The live site is fully operational at "
    "www.elviscodeinterstate.com.", highlight_style
))

# Section 2
story.append(Paragraph("2. Project Scope Summary (Delivered)", section_style))
deliverables = [
    "✅ Front-End Development: Responsive, high-performance website built with Next.js 14, TypeScript, and Tailwind CSS.",
    '✅ Lead Generation System: Fully functional "Request a Quote" multi-step form connected to the client\'s specified Zoho Mail via backend API.',
    "✅ Domain & Backend Management: Initial setup and configuration of the domain and hosting environment on the client's behalf, as requested.",
    "✅ Content & Structure: All pages (Home, About, Services, Gallery, Contact) populated with client-provided content and images.",
    "✅ Handover Ready Code: Clean, documented source code structured for easy future handoff or transfer."
]
for item in deliverables:
    story.append(Paragraph(item, bullet_style))

story.append(Paragraph(
    "Note on Future Enhancements: The current deliverable is a website. The client's noted desire "
    "for a backend admin panel (for gallery updates, announcements, etc.) falls into the realm of "
    "a custom web application, which constitutes a separate project scope.", normal_style
))

# Section 3
story.append(Paragraph("3. Technology Implementation", section_style))
tech_table_data = [
    ["Component", "Technology Used", "Notes"],
    ["Frontend", "Next.js 14, React, TypeScript", "For optimal SEO and performance."],
    ["Styling", "Tailwind CSS", "Ensures a fully responsive design."],
    ["Form & Mail", "React Hook Form, Nodemailer", "Integrated with Zoho Mail as specified."],
    ["Hosting", "Vercel", "Configured for the client's domain."],
    ["Code Handover", "Full Git Repository", "All source files packaged and ready for client transfer."]
]
tech_table = Table(tech_table_data, colWidths=[100, 150, doc.width-250])
tech_table.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,0), QUANTIVO_BG_LIGHT),
    ('FONT', (0,0), (-1,0), 'Helvetica-Bold'),
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#dee2e6')),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('LEFTPADDING', (0,0), (-1,-1), 4),
    ('RIGHTPADDING', (0,0), (-1,-1), 4)
]))
story.append(tech_table)
story.append(Spacer(1, 6))
story.append(Paragraph(
    "Key Delivery: The website's contact and quote forms are operational and sending emails directly "
    "to the client's Zoho Mail account.", highlight_style
))

# Section 4
story.append(Paragraph("4. Handover Details & Next Steps", section_style))
handover_points = [
    "Code Delivery: The complete project source code (frontend only) is delivered with this document. Client may transfer to any hosting provider.",
    "Access Credentials: All login credentials for domain registrar and Vercel hosting platform provided directly to client's manager.",
    "Maintenance: Codebase is well-documented. Future visual/content updates require a front-end developer.",
    "Phase II - Web Application: Development of a secure admin backend is recommended as a follow-on project for full web app functionality."
]
for item in handover_points:
    story.append(Paragraph(f"• {item}", bullet_style))

# Section 5: Signatures
story.append(Paragraph("5. Signatures", section_style))
signatures_data = [
    ["For Quantivo Inc. Ltd.", "For Elvisco De Interstate LLC"],
    ["Rawling Mukhen\nFounder, Quantivo Inc. Ltd.\nDate: January 19, 2026",
     "Name: ______________________\nTitle: ______________________\nCompany: Elvisco De Interstate LLC\nDate: ______________________"]
]
signatures_table = Table(signatures_data, colWidths=[doc.width/2-10]*2)
signatures_table.setStyle(TableStyle([
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#dee2e6')),
    ('BACKGROUND', (0,0), (-1,0), QUANTIVO_BG_LIGHT),
    ('FONT', (0,0), (-1,0), 'Helvetica-Bold'),
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('ALIGN', (0,0), (-1,0), 'CENTER'),
    ('LEFTPADDING', (0,0), (-1,-1), 6),
    ('RIGHTPADDING', (0,0), (-1,-1), 6)
]))
story.append(signatures_table)
story.append(Spacer(1, 20))

# Footer
story.append(Paragraph(
    "Document: QNT-2026-001 | Generated: 2026-01-19 | Quantivo Inc. Ltd.",
    ParagraphStyle('Footer', fontSize=8, alignment=TA_CENTER, textColor=QUANTIVO_GRAY)
))

# Build PDF
doc.build(story, onFirstPage=draw_top_bottom, onLaterPages=draw_top_bottom)

print(f"✅ PDF generated: {file_name}")
from reportlab.lib.pagesizes import A4