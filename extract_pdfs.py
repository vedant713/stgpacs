#!/usr/bin/env python3
import fitz
import os, json

PDF_DIRS = ["brochure1", "brochure2"]
OUTPUT_IMG_DIR = "images/products"
os.makedirs(OUTPUT_IMG_DIR, exist_ok=True)

products = []
for pdf_dir in PDF_DIRS:
    pdf_files = [f for f in os.listdir(pdf_dir) if f.lower().endswith(".pdf")]
    for pdf_file in sorted(pdf_files):
        pdf_path = os.path.join(pdf_dir, pdf_file)
        print(f"\n{'='*60}\nProcessing: {pdf_path}\n{'='*60}")
        doc = fitz.open(pdf_path)
        full_text = ""
        for page_num, page in enumerate(doc):
            full_text += f"\n--- Page {page_num+1} ---\n{page.get_text()}"
        print(full_text[:4000])
        safe_name = pdf_file.replace(".pdf","").replace(" ","_").replace(",","").replace("(","").replace(")","")
        extracted_images = []
        for page_num, page in enumerate(doc):
            for img_idx, img in enumerate(page.get_images(full=True)):
                xref = img[0]
                base_image = doc.extract_image(xref)
                img_bytes = base_image["image"]
                img_ext = base_image["ext"]
                img_filename = f"{safe_name}_p{page_num+1}_img{img_idx+1}.{img_ext}"
                img_path = os.path.join(OUTPUT_IMG_DIR, img_filename)
                with open(img_path, "wb") as f:
                    f.write(img_bytes)
                extracted_images.append(f"images/products/{img_filename}")
                print(f"  Saved image: {img_path}")
        products.append({"source_pdf": pdf_path, "pdf_name": pdf_file, "safe_name": safe_name, "text": full_text, "images": extracted_images})
        doc.close()

with open("extracted_products.json","w") as f:
    json.dump(products, f, indent=2)
print(f"\nDone! {len(products)} products extracted.")
