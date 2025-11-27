import { useState } from "react";
import { Button } from "../ui/button";
import { X } from "lucide-react";
import "./style/ImageModalButton.css"; // import the CSS

export default function ImageModalButton() {
  const [showImage, setShowImage] = useState(false);

  return (
    <div>
      {/* Learn More Button */}
      <Button
        size="lg"
        variant="outline"
        className="border-2 border-white text-white hover:bg-white/10 px-8 rounded-full"
        onClick={() => setShowImage(true)}
      >
        Learn More
      </Button>

      {/* Modal Overlay */}
      {showImage && (
        <div className="modal-overlay" onClick={() => setShowImage(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowImage(false)}>
              <X className="h-5 w-5" />
            </button>
            <img src="/src/img/Fohow/therapy-treatment.jpg" alt="Learn More" />
          </div>
        </div>
      )}
    </div>
  );
}


// import { useState } from "react";
// import { Button } from "../ui/button";

// export default function ImageModalButton() {
//   const [showImage, setShowImage] = useState(false);

//   return (
//     <div>
//       {/* Button */}
//       <Button
//         size="lg"
//         variant="outline"
//         className="border-2 border-white text-white hover:bg-white/10 px-8 rounded-full"
//         onClick={() => setShowImage(true)}
//       >
//         Learn More
//       </Button>

//       {/* Image Modal */}
//       {showImage && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
//           onClick={() => setShowImage(false)}
//         >
//           <img
//             src="/src/img/Fohow/therapy-treatment.jpg"
//             alt="Learn More"
//             className="max-w-full max-h-[90vh] rounded-lg shadow-lg"
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//       )}
//     </div>
//   );
// }
