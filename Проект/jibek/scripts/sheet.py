import sys, glob
from PIL import Image, ImageDraw, ImageFont
src, out, labels, font = sys.argv[1], sys.argv[2], sys.argv[3].split('|'), sys.argv[4]
shots = sorted(glob.glob(src + '/sk*.png'), key=lambda f: int(f.split('sk')[-1][:-4]))[:len(labels)]
W, H = 432, 768; cols = 4; rows = (len(shots) + cols - 1) // cols
sheet = Image.new('RGB', (cols * W + (cols + 1) * 16, rows * (H + 60) + 16), (24, 24, 28)); d = ImageDraw.Draw(sheet)
fnt = ImageFont.truetype(font, 26)
for i, f in enumerate(shots):
    x = 16 + (i % cols) * (W + 16); y = 16 + (i // cols) * (H + 60)
    sheet.paste(Image.open(f).convert('RGB').resize((W, H), Image.LANCZOS), (x, y + 44)); d.text((x, y + 6), labels[i], font=fnt, fill=(243, 201, 105))
sheet.save(out, quality=88)
