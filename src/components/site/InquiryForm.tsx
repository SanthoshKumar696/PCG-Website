import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { toast } from "sonner";

type Inputs = {
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

export function InquiryForm({ compact = false }: { compact?: boolean }) {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<Inputs>();

  const onSubmit = async (data: Inputs) => {
    await new Promise((r) => setTimeout(r, 700));
    console.log("inquiry", data);
    toast.success("Inquiry received — our team will reach out within 2 business hours.");
    reset();
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit(onSubmit)}
      className={`rounded-2xl bg-card border border-border ${compact ? "p-6" : "p-8"} shadow-card space-y-4`}
    >
      <div>
        <h3 className="font-display text-xl font-bold text-navy">Inquiry Request</h3>
        <p className="text-sm text-muted-foreground">Tell us about your application and our engineers will respond shortly.</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Full Name" {...register("name", { required: true })} placeholder="Jane Engineer" />
        <Field label="Company" {...register("company", { required: true })} placeholder="Acme Industries" />
        <Field label="Business Email" type="email" {...register("email", { required: true })} placeholder="jane@acme.com" />
        <Field label="Phone" {...register("phone")} placeholder="+65 9123 4567" />
      </div>
      <Field label="Product Interest" {...register("interest")} placeholder="e.g. hydraulic oils, marine engine oils" />
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-navy/70">Message</label>
        <textarea
          rows={4}
          {...register("message", { required: true })}
          className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange"
          placeholder="Describe your machinery, volumes, or technical questions..."
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-orange-glow hover:scale-[1.01] active:scale-[0.99] transition-transform disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Submit Inquiry"} <Send className="h-4 w-4" />
      </button>
    </motion.form>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-navy/70">{label}</label>
      <input
        {...rest}
        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange"
      />
    </div>
  );
}
