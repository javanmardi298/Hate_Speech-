#!/usr/bin/env python3
"""maintenance.pdf for RAG Episode 4: the Lumen maintenance table (guide 3.E, maintenance-table) as a one-page PDF.
The table is drawn column by column (as some report generators do), so a plain text-layer extraction reads the
cells out of row order, while a layout-aware parser can rebuild the rows."""
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

out = Path(__file__).with_name("maintenance.pdf")
c = canvas.Canvas(str(out), pagesize=A4)
W, H = A4
c.setFont("Helvetica-Bold", 16); c.drawString(72, H - 90, "Lumen Robotics - Maintenance Schedule")
c.setFont("Helvetica", 10); c.drawString(72, H - 110, "Applies to Rover X2 and Rover X3. Version 2025-04.")
cols = [("Component", ["Wheels", "Lidar", "Battery"]), ("Task", ["inspection", "cleaning", "check"]),
        ("Interval", ["every 6 months", "monthly", "every 3 months"])]
x0, y0, cw, rh = 72, H - 150, 150, 26
for j, (head, cells) in enumerate(cols):               # column by column
    c.setFont("Helvetica-Bold", 11); c.drawString(x0 + j * cw + 8, y0 - 18, head)
    c.setFont("Helvetica", 11)
    for i, cell in enumerate(cells):
        c.drawString(x0 + j * cw + 8, y0 - 18 - (i + 1) * rh, cell)
for i in range(5):
    c.line(x0, y0 - i * rh, x0 + 3 * cw, y0 - i * rh)
for j in range(4):
    c.line(x0 + j * cw, y0, x0 + j * cw, y0 - 4 * rh)
c.setFont("Helvetica", 9); c.drawString(72, y0 - 4 * rh - 30, "Record each task in the Lumen Management Suite.")
c.showPage(); c.save()
print("wrote", out)
