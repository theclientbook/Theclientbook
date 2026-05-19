import { CheckCircle2 } from "lucide-react";

export default function FormFillSuccess() {
  return (
    <main className="min-h-screen bg-[#F7F6F4] flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md w-full text-center">
        <div className="mb-6">
          <span className="font-brand text-sm font-medium text-[#C2A3A3] select-none">
            The Client Book
          </span>
        </div>

        <div className="flex justify-center mb-4">
          <CheckCircle2 size={56} className="text-[#C2A3A3]" />
        </div>

        <h1 className="font-brand text-2xl font-medium text-[#4A4A4A]">
          Form submitted
        </h1>
        <p className="text-[#9a9a9a] text-sm mt-2 leading-relaxed">
          Thank you for completing your form. Your responses have been sent to your practitioner.
          You can close this page now.
        </p>
      </div>
    </main>
  );
}
