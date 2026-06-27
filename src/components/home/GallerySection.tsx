import Image from "next/image";

const galleryImages = [
  "https://segguinee.com/wp-content/uploads/2023/01/DSC_0090-scaled.jpg",
  "https://segguinee.com/wp-content/uploads/2023/01/DSC_0415-scaled.jpg",
  "https://segguinee.com/wp-content/uploads/2023/01/DSC_0449-scaled.jpg",
  "https://segguinee.com/wp-content/uploads/2023/01/DSC_8157-scaled.jpg",
  "https://segguinee.com/wp-content/uploads/2023/01/DSC_8163-scaled.jpg",
  "https://segguinee.com/wp-content/uploads/2023/01/DSC_8232-scaled.jpg",
  "https://segguinee.com/wp-content/uploads/2023/01/DSC_8233-scaled.jpg",
  "https://segguinee.com/wp-content/uploads/2023/01/DSC_8289-scaled.jpg",
  "https://segguinee.com/wp-content/uploads/2023/01/DSC_8320-scaled.jpg",
  "https://segguinee.com/wp-content/uploads/2023/01/DSC_8332-scaled.jpg",
  "https://segguinee.com/wp-content/uploads/2023/01/DSC_9617-scaled.jpg",
  "https://segguinee.com/wp-content/uploads/2023/01/IMG_1027-scaled.jpg",
];

export default function GallerySection() {
  return (
    <section className="bg-[#1a1a1a] py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <h2 className="mb-10 text-center font-[family-name:var(--font-montserrat)] text-3xl font-bold text-white">
          La SEG en images
        </h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {galleryImages.map((src, index) => (
            <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={src}
                alt={`SEG Guinée photo ${index + 1}`}
                fill
                className="object-cover transition-transform duration-300 hover:scale-110"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
