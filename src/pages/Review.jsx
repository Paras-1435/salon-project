// import React, { useState } from "react";

// // ReviewsComponent.jsx
// // Responsive Reviews / Testimonials component using Tailwind CSS.
// // - Each card shows a circular user image centered above the card.
// // - An "Add review" button opens a simple modal to submit a new review.
// // - Easy to plug into any React + Tailwind project.

// export default function ReviewsComponent() {
//   const [reviews, setReviews] = useState([
//     {
//       id: 1,
//       name: "Asha Patel",
//       avatar: "/images/team1.png", // replace with your image path or URL
//       rating: 5,
//       text: "Amazing service — loved the attention to detail and friendly staff!",
//     },
//     {
//       id: 2,
//       name: "Rahul Singh",
//       avatar: "/images/team1.png",
//       rating: 4,
//       text: "Great experience. Will visit again for sure.",
//     },
//     {
//       id: 3,
//       name: "Sana Khan",
//       avatar: "/images/team1.png",
//       rating: 5,
//       text: "Absolutely beautiful results — highly recommended!",
//     },
//   ]);

//   const [isOpen, setIsOpen] = useState(false);
//   const [form, setForm] = useState({ name: "", avatar: "", rating: 5, text: "" });

//   function openModal() {
//     setForm({ name: "", avatar: "", rating: 5, text: "" });
//     setIsOpen(true);
//   }

//   function closeModal() {
//     setIsOpen(false);
//   }

//   function handleSubmit(e) {
//     e.preventDefault();
//     const next = {
//       id: Date.now(),
//       ...form,
//     };
//     setReviews((r) => [next, ...r]);
//     closeModal();
//   }

//   return (
//     <>

//     <section className="max-w-6xl mx-auto px-4 py-10">
//       <div className="flex items-center justify-center  mb-15">
//         <h2 className="text-3xl  font-semibold">Customer Reviews</h2>

//       </div>

//       <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
//         {reviews.map((r) => (
//           <article key={r.id} className="relative bg-zinc-900 rounded-2xl shadow-md pt-12 pb-6 px-6">
//             {/* Circular avatar positioned above the card */}
//             <div className="absolute left-1/2 -translate-x-1/2 -top-8">
//               <img
//                 src={r.avatar}
//                 alt={`${r.name} avatar`}
//                 className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-sm"
//               />
//             </div>

//             <div className="mt-6 text-center">
//               <h3 className="font-semibold">{r.name}</h3>
//               <div className="mt-2 text-yellow-500">
//                 {/* simple star display */}
//                 {Array.from({ length: 5 }).map((_, i) => (
//                   <span key={i} className={i < r.rating ? "inline-block" : "inline-block text-gray-300"}>
//                     ★
//                   </span>
//                 ))}
//               </div>

//               <p className="mt-4 text-gray-600 text-sm">{r.text}</p>
//             </div>

//           </article>

//         ))}
//       </div>
//        <button
//           onClick={openModal}
//           className="px-4 py-2 bg-pink-600  text-white rounded-lg shadow-sm hover:bg-pink-700 transition"
//           aria-haspopup="dialog"
//         >
//           Give a review
//       </button>

//       {/* Modal */}
//       {isOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
//           <div className="absolute inset-0 bg-black/40" onClick={closeModal} />

//           <form
//             onSubmit={handleSubmit}
//             className="relative bg-zinc-800 rounded-xl max-w-md w-full p-6 shadow-xl z-10"
//             role="dialog"
//             aria-modal="true"
//           >
//             <h3 className="text-lg font-medium mb-4">Leave a review</h3>

//             <label className="block text-sm mb-2">Name</label>
//             <input
//               required
//               value={form.name}
//               onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
//               className="w-full mb-3 border rounded px-3 py-2"
//               placeholder="Your name"
//             />

//             <label className="block text-sm mb-2">Avatar image URL</label>
//             <input
//               value={form.avatar}
//               onChange={(e) => setForm((f) => ({ ...f, avatar: e.target.value }))}
//               className="w-full mb-3 border rounded px-3 py-2"
//               placeholder="/images/your-image.jpg or https://..."
//             />

//             <label className="block text-sm mb-2">Rating</label>
//             <select
//               value={form.rating}
//               onChange={(e) => setForm((f) => ({ ...f, rating: Number(e.target.value) }))}
//               className="w-full mb-3 border rounded px-3 py-2"
//             >
//               {[5, 4, 3, 2, 1].map((n) => (
//                 <option key={n} value={n}>
//                   {n} star{n > 1 ? "s" : ""}
//                 </option>
//               ))}
//             </select>

//             <label className="block text-sm mb-2">Review</label>
//             <textarea
//               required
//               value={form.text}
//               onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
//               className="w-full mb-4 border rounded px-3 py-2 h-24"
//               placeholder="Write your review..."
//             />

//             <div className="flex justify-end gap-3">
//               <button type="button" onClick={closeModal} className="px-4 py-2 rounded-md border">
//                 Cancel
//               </button>
//               <button type="submit" className="px-4 py-2 rounded-md bg-pink-600 text-white">
//                 Submit
//               </button>
//             </div>
//           </form>
//         </div>
//       )}
//     </section>
//     </>
//   );
// }


//code 2:-

// import React, { useState } from "react";

// export default function ReviewsComponent() {
//   const [reviews, setReviews] = useState([
//     {
//       id: 1,
//       name: "Asha Patel",
//       avatar: "/images/team1.png",
//       rating: 5,
//       text: "Amazing service — loved the attention to detail and friendly staff!",
//     },
//     {
//       id: 2,
//       name: "Rahul Singh",
//       avatar: "/images/team1.png",
//       rating: 4,
//       text: "Great experience. Will visit again for sure.",
//     },
//     {
//       id: 3,
//       name: "Sana Khan",
//       avatar: "/images/team1.png",
//       rating: 5,
//       text: "Absolutely beautiful results — highly recommended!",
//     },
//   ]);

//   const [isOpen, setIsOpen] = useState(false);
//   const [form, setForm] = useState({ name: "", avatar: "", rating: 5, text: "" });

//   function openModal() {
//     setForm({ name: "", avatar: "", rating: 5, text: "" });
//     setIsOpen(true);
//   }

//   function closeModal() {
//     setIsOpen(false);
//   }

//   function handleSubmit(e) {
//     e.preventDefault();
//     const next = {
//       id: Date.now(),
//       ...form,
//     };
//     setReviews((r) => [next, ...r]);
//     closeModal();
//   }

//   return (
//     <>
//       <section className="max-w-6xl mx-auto px-4 py-10">
//         <div className="flex items-center justify-center mb-10">
//           <h2 className="text-3xl font-semibold">Customer Reviews</h2>
//         </div>

//         {/* Marquee container */}
//         <div className="overflow-hidden border-y-2 border-pink-600 py-6">
//           <div className="flex gap-8 animate-scroll hover:[animation-play-state:paused] w-max">
//             {[...reviews, ...reviews].map((r, i) => (
//               <article
//                 key={r.id + "-" + i}
//                 className="relative min-w-[280px] max-w-[320px] bg-zinc-900 rounded-2xl shadow-md pt-12 pb-6 px-6"
//               >
//                 {/* Circular avatar */}
//                 <div className="absolute left-1/2 -translate-x-1/2 -top-8">
//                   <img
//                     src={r.avatar || "/images/team1.png"}
//                     alt={`${r.name} avatar`}
//                     className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-sm"
//                   />
//                 </div>

//                 <div className="mt-6 text-center">
//                   <h3 className="font-semibold">{r.name}</h3>
//                   <div className="mt-2 text-yellow-500">
//                     {Array.from({ length: 5 }).map((_, i) => (
//                       <span
//                         key={i}
//                         className={i < r.rating ? "inline-block" : "inline-block text-gray-300"}
//                       >
//                         ★
//                       </span>
//                     ))}
//                   </div>
//                   <p className="mt-4 text-gray-400 text-sm">{r.text}</p>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>

//         <div className="flex justify-center mt-6">
//           <button
//             onClick={openModal}
//             className="px-4 py-2 bg-pink-600 text-white rounded-lg shadow-sm hover:bg-pink-700 transition"
//           >
//             Give a review
//           </button>
//         </div>

//         {/* Modal */}
//         {isOpen && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
//             <div className="absolute inset-0 bg-black/40" onClick={closeModal} />
//             <form
//               onSubmit={handleSubmit}
//               className="relative bg-zinc-800 rounded-xl max-w-md w-full p-6 shadow-xl z-10"
//             >
//               <h3 className="text-lg font-medium mb-4">Leave a review</h3>

//               <label className="block text-sm mb-2">Name</label>
//               <input
//                 required
//                 value={form.name}
//                 onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
//                 className="w-full mb-3 border rounded px-3 py-2"
//                 placeholder="Your name"
//               />

//               <label className="block text-sm mb-2">Avatar image URL</label>
//               <input
//                 value={form.avatar}
//                 onChange={(e) => setForm((f) => ({ ...f, avatar: e.target.value }))}
//                 className="w-full mb-3 border rounded px-3 py-2"
//                 placeholder="/images/your-image.jpg or https://..."
//               />

//               <label className="block text-sm mb-2">Rating</label>
//               <select
//                 value={form.rating}
//                 onChange={(e) => setForm((f) => ({ ...f, rating: Number(e.target.value) }))}
//                 className="w-full mb-3 border rounded px-3 py-2"
//               >
//                 {[5, 4, 3, 2, 1].map((n) => (
//                   <option key={n} value={n}>
//                     {n} star{n > 1 ? "s" : ""}
//                   </option>
//                 ))}
//               </select>

//               <label className="block text-sm mb-2">Review</label>
//               <textarea
//                 required
//                 value={form.text}
//                 onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
//                 className="w-full mb-4 border rounded px-3 py-2 h-24"
//                 placeholder="Write your review..."
//               />

//               <div className="flex justify-end gap-3">
//                 <button type="button" onClick={closeModal} className="px-4 py-2 rounded-md border">
//                   Cancel
//                 </button>
//                 <button type="submit" className="px-4 py-2 rounded-md bg-pink-600 text-white">
//                   Submit
//                 </button>
//               </div>
//             </form>
//           </div>
//         )}
//       </section>
//     </>
//   );
// }

// ReviewsComponent.jsx
import React, { useState } from "react";

export default function ReviewsComponent() {
  const [thankYouOpen, setThankYouOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({ name: "", avatar: "", rating: 5, text: "" });

  const [reviews, setReviews] = useState([
    { id: 1, name: "Asha Patel", avatar: "/images/team1.png", rating: 5, text: "Amazing service — loved the attention to detail and friendly staff!", date: "12 September, 2:30 PM" },
    { id: 2, name: "Rahul Singh", avatar: "/images/team1.png", rating: 4, text: "Great experience. Will visit again for sure.", date: "15 September, 10:15 AM" },
    { id: 3, name: "Sana Khan", avatar: "/images/team1.png", rating: 5, text: "Absolutely beautiful results — highly recommended!", date: "20 September, 4:45 PM" },
  ]);

  // Open & close modal
  const openModal = () => {
    setForm({ name: "", avatar: "", rating: 5, text: "" });
    setIsOpen(true);
  };
  const closeModal = () => setIsOpen(false);

  // Submit new review
  const handleSubmit = (e) => {
    e.preventDefault();

   const now = new Date();
const formattedDate = `${now.getDate()} ${now.toLocaleString("default", { month: "long" })} ${now.getFullYear()}, ${
  now.getHours() % 12 || 12
}:${now.getMinutes().toString().padStart(2, "0")} ${now.getHours() >= 12 ? "PM" : "AM"}`;


    setReviews((r) => [{ id: Date.now(), ...form, date: formattedDate }, ...r]);
    closeModal();

    setThankYouOpen(true);
    setTimeout(() => setThankYouOpen(false), 3000);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex flex-col items-center justify-center mb-10">
        <h2 className="text-4xl font-semibold">Customer Reviews</h2>
        <p className="mt-2 text-gray-300 sm:text-base italic">“Where satisfaction speaks louder than words”.</p>
      </div>

      {/* Total reviews badge */}
      <div className="flex justify-end mb-4">
        <div className="flex items-center gap-2 bg-zinc-900 px-3 py-1 rounded-full shadow">
          <span className="text-sm font-medium text-gray-300">Total Reviews</span>
          <span className="w-6 h-6 flex items-center justify-center rounded-full bg-pink-600 text-white text-xs font-bold">
            {reviews.length}
          </span>
        </div>
      </div>

      {/* Marquee */}
      <div className="marquee overflow-hidden border-y-2 border-pink-600 py-8">
        <div className="marquee-track flex gap-8 w-max py-8 animate-scroll" style={{ animationDuration: `${reviews.length * 8}s` }}>
          {[...reviews, ...reviews].map((r, i) => (
            <article key={r.id + "-" + i} className="relative min-w-[280px] max-w-[320px] bg-zinc-900 shadow-gray-400 rounded-2xl shadow-md pt-12 pb-6 px-6">
              {/* Avatar */}
              <div className="absolute left-1/2 -translate-x-1/2 -top-8">
                <img src={r.avatar || "/images/team1.png"} alt={`${r.name} avatar`} className="w-16 h-16 rounded-full object-cover shadow-gray-500 shadow-md" />
              </div>

              {/* Content */}
              <div className="mt-6 text-center">
                <h3 className="font-semibold">{r.name}</h3>
                <div className="mt-2 text-yellow-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={i < r.rating ? "inline-block" : "inline-block text-gray-300"}>★</span>
                  ))}
                </div>
                <p className="mt-4 text-gray-300 text-sm">{r.text}</p>
              </div>

              {/* Date & Time */}
              <span className="absolute bottom-2 left-3 text-xs text-gray-400">{r.date}</span>
            </article>
          ))}
        </div>
      </div>

      {/* Give a review button */}
      <div className="flex justify-center mt-6">
        <button onClick={openModal} className="px-4 py-2 bg-pink-600/50 text-white rounded-lg shadow-sm hover:bg-pink-700 transition">
          Give a review
        </button>
      </div>

      {/* Review Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/40" onClick={closeModal} />
          <form onSubmit={handleSubmit} className="relative bg-zinc-800 rounded-xl max-w-md w-full p-6 shadow-xl z-10">
            <h3 className="text-lg font-medium mb-4">Leave a review</h3>

            <label className="block text-sm mb-2">Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full mb-3 border rounded px-3 py-2"
              placeholder="Your name"
            />

            <label className="block text-sm mb-2">Upload your image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const url = URL.createObjectURL(file);
                  setForm((f) => ({ ...f, avatar: url }));
                }
              }}
              className="w-full mb-3 border rounded px-3 py-2"
            />

            <label className="block text-sm mb-2">Rating</label>
            <select
              value={form.rating}
              onChange={(e) => setForm((f) => ({ ...f, rating: Number(e.target.value) }))}
              className="w-full mb-3 border bg-zinc-800 rounded px-3 py-2"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} star{n > 1 ? "s" : ""}
                </option>
              ))}
            </select>

            <label className="block text-sm mb-2">Review</label>
            <textarea
              required
              value={form.text}
              onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
              className="w-full mb-4 border rounded px-3 py-2 h-24"
              placeholder="Write your review..."
            />

            <div className="flex justify-end gap-3">
              <button type="button" onClick={closeModal} className="px-4 py-2 rounded-md border">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-md bg-pink-600 text-white">
                Submit
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Thank-you Modal */}
      {thankYouOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative bg-pink-500/50 text-white rounded-xl p-6 shadow-xl z-10 w-64 sm:w-80 md:w-96">
            <h3 className="text-xl font-semibold text-center">Thank You for Your Review!</h3>
            <p className="text-sm text-gray-100 mt-2 text-center">We appreciate your feedback 💖</p>
          </div>
        </div>
      )}
    </section>
  );
}
