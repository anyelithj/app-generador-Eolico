// // components/MethodCard.tsx
// "use client";
// /**
//  * components/MethodCard.tsx - Tarjeta representativa de una etapa del método científico
//  *
//  * - Componente cliente para permitir animaciones e interactividad (Framer Motion en la especificación).
//  * - Aquí se deja preparado para integrarse con Framer Motion sin añadir la dependencia.
//  *
//  * Props tipadas para seguridad.
//  */

// import React from "react";

// type Props = {
//   title: string;
//   description: string;
//   icon?: string;
// };

// export default function MethodCard({ title, description, icon }: Props) {
//   return (
//     <article className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-start">
//       {/* Icono (imagen) */}
//       {icon && <img src={icon} alt={`${title} icon`} className="h-10 w-10 mb-3" />}
//       <h4 className="font-semibold">{title}</h4>
//       <p className="text-sm text-slate-600 mt-1">{description}</p>
//       {/* Aquí se podrían añadir botones o animaciones (Framer Motion) si se solicita */}
//     </article>
//   );
// }

// // final
// "use client";
// /**
//  * components/MethodCard.tsx - Tarjeta del método científico con modal
//  */

// import React, { useState } from "react";
// import Modal from "./Modal";

// type Props = {
//   title: string;
//   description: string;
//   icon?: string;
//   content?: string; // 🔹 Texto extendido para el modal
// };

// export default function MethodCard({ title, description, icon, content }: Props) {
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//       <article
//         onClick={() => setOpen(true)}
//         className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-start cursor-pointer hover:shadow-md transition"
//       >
//         {icon && <img src={icon} alt={`${title} icon`} className="h-10 w-10 mb-3" />}
//         <h4 className="font-semibold text-lg">{title}</h4>
//         <p className="text-sm text-slate-600 mt-1">{description}</p>
//       </article>

//       {/* Modal */}
//       <Modal isOpen={open} onClose={() => setOpen(false)} title={title}>
//         <p>{content ?? description}</p>
//       </Modal>
//     </>
//   );
// }
// "use client";
// /**
//  * components/MethodCard.tsx - Tarjeta del método científico con modal
//  */

// import React, { useState } from "react";
// import Modal from "./Modal";

// type Props = {
//   title: string;
//   description: string;
//   icon?: string;
//   content?: string;
// };

// export default function MethodCard({ title, description, icon, content }: Props) {
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//       <article
//         onClick={() => setOpen(true)}
//         className="card cursor-pointer flex flex-col items-center justify-start text-center min-h-[260px] hover:shadow-lg hover:scale-[1.03] transition-all duration-300"
//       >
//         {icon && (
//           <img
//             src={icon}
//             alt={`${title} icon`}
//             className="h-20 w-20 mb-4 object-contain"
//           />
//         )}
//         <h4 className="font-semibold text-lg mb-2 text-[var(--color-heading)]">{title}</h4>
//         <p className="text-sm text-slate-600">{description}</p>
//       </article>

//       {/* Modal */}
//       <Modal isOpen={open} onClose={() => setOpen(false)} title={title} icon={icon}>
//         <p>{content ?? description}</p>
//       </Modal>
//     </>
//   );
// }
// "use client";
// /**
//  * components/MethodCard.tsx - Tarjeta del método científico con modal
//  */

// import React, { useState } from "react";
// import Modal from "./Modal";

// type Props = {
//   title: string;
//   description: string;
//   icon?: string;
//   content?: string; // 🔹 Texto extendido para el modal
// };

// export default function MethodCard({ title, description, icon, content }: Props) {
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//       <article
//         onClick={() => setOpen(true)}
//         className="bg-[var(--color-card)] p-6 rounded-2xl shadow-md flex flex-col items-center 
//                    cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all duration-300 
//                    border border-[var(--color-border)] min-h-[240px]"
//       >
//         {/* Imagen más grande */}
//         {icon && (
//           <img
//             src={icon}
//             alt={`${title} icon`}
//             className="h-20 w-20 mb-4"
//           />
//         )}
//         <h4 className="font-semibold text-xl text-[var(--color-heading)] mb-2 text-center">
//           {title}
//         </h4>
//         <p className="text-base text-slate-700 text-center leading-relaxed">
//           {description}
//         </p>
//       </article>

//       {/* Modal */}
//       <Modal isOpen={open} onClose={() => setOpen(false)} title={title} icon={icon}>
//         <p className="text-lg leading-relaxed">{content ?? description}</p>
//       </Modal>
//     </>
//   );
// }
"use client";
/**
 * components/MethodCard.tsx - Tarjeta del método científico con modal
 */

import React, { useState } from "react";
import Modal from "./Modal";

type Props = {
  title: string;
  description: string;
  icon?: string;
  content?: string; // 🔹 Texto extendido para el modal
};

export default function MethodCard({ title, description, icon, content }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <article
        onClick={() => setOpen(true)}
        className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center 
                   cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all duration-300 
                   border border-gray-200 min-h-[240px]"
      >
        {/* Imagen más grande */}
        {icon && (
          <img
            src={icon}
            alt={`${title} icon`}
            className="h-24 w-24 mb-4"
          />
        )}
        <h4 className="font-semibold text-xl text-gray-800 mb-2 text-center">
          {title}
        </h4>
        <p className="text-base text-gray-600 text-center leading-relaxed">
          {description}
        </p>
      </article>

      {/* Modal */}
      <Modal isOpen={open} onClose={() => setOpen(false)} title={title} icon={icon}>
        <p className="text-lg leading-relaxed">{content ?? description}</p>
      </Modal>
    </>
  );
}
// final
