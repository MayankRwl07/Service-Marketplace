export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-20">
      <h1 className="font-display text-3xl mb-4">About ServiceHub</h1>
      <p className="text-slate-600 leading-relaxed mb-4">
        ServiceHub connects customers with independent merchants offering home and personal
        services &mdash; cleaning, repairs, salon visits, and more. Merchants list their own
        services, manage bookings, and get paid securely; customers browse, book, and pay in a
        few clicks.
      </p>
      <p className="text-slate-600 leading-relaxed">
        This project was built as a 6-week internship deliverable, using the MERN stack with
        production-oriented practices: role-based auth, Stripe payments, Cloudinary image
        uploads, and a clean, documented REST API.
      </p>
    </div>
  );
}
