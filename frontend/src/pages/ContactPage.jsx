import { useState } from "react";
import toast from "react-hot-toast";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
import MainLayout from "../layouts/MainLayout";
import PageTransition from "../components/ui/PageTransition";
import Reveal from "../components/ui/Reveal";
import FormInput from "../components/ui/FormInput";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Thanks! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <MainLayout>
      <PageTransition>
        <section className="container-app py-20">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Get in touch</span>
            <h1 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
              Contact us
            </h1>
            <p className="mt-4 text-slate-500 dark:text-slate-300">
              Questions, partnerships, or feedback — we'd love to hear from you.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5">
            <Reveal className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="rounded-card border border-slate-100 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
                <FormInput
                  label="Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <FormInput
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
                <div className="mb-5">
                  <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
                <button type="submit" className="btn-gradient w-full">
                  Send Message
                </button>
              </form>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-2">
              <div className="space-y-6">
                {[
                  { icon: HiOutlineMail, label: "Email", value: "hello@diragrad.com" },
                  { icon: HiOutlinePhone, label: "Phone", value: "+91 98765 43210" },
                  { icon: HiOutlineLocationMarker, label: "Office", value: "Bengaluru, India" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon size={20} />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-dark dark:text-white">{label}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </PageTransition>
    </MainLayout>
  );
};

export default ContactPage;
