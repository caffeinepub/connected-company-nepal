import { CheckCircle, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { useActor } from "../hooks/useActor";

const serviceOptions = [
  "Digital & IT Services",
  "Cloud & Infrastructure",
  "AI & Automation",
  "Cybersecurity",
  "Engineering & Technology",
  "Other",
];

export default function Contact() {
  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
    serviceInterest: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in all required fields.");
      return;
    }
    if (!actor) {
      setError("Connection not ready. Please try again.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const id = crypto.randomUUID();
      await actor.addSubmission(id, {
        name: form.name,
        email: form.email,
        company: form.company || undefined,
        phone: form.phone || undefined,
        message: form.message,
        serviceInterest: form.serviceInterest || "General",
      });
      setSubmitted(true);
      setForm({
        name: "",
        email: "",
        company: "",
        phone: "",
        message: "",
        serviceInterest: "",
      });
    } catch {
      setError("Failed to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl text-white text-sm outline-none transition-all duration-200 focus:border-[#29C7FF] placeholder-[#4A6B7A]";
  const inputStyle = {
    background: "rgba(15,36,50,0.8)",
    border: "1px solid #2E4D5A",
  };

  return (
    <section id="contact" className="py-24" style={{ background: "#0B1620" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-[#29C7FF] text-sm font-semibold uppercase tracking-widest mb-3">
            Get in Touch
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Contact Us
          </h2>
          <div
            className="w-16 h-1 rounded-full mx-auto"
            style={{ background: "linear-gradient(90deg, #1E8EA6, #29C7FF)" }}
          />
        </div>
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-white font-bold text-xl mb-4">
                Get In Touch
              </h3>
              <p className="text-[#A9B8C6] text-sm leading-relaxed">
                Ready to transform your business? Contact us and our team of
                experts will get back to you within 24 hours.
              </p>
            </div>
            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  label: "Headquarters",
                  value: "Kathmandu, Nepal",
                },
                { icon: Phone, label: "Phone", value: "+977 1-4XXXXXX" },
                {
                  icon: Mail,
                  label: "Email",
                  value: "info@connectedcompany.np",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(41,199,255,0.1)" }}
                  >
                    <item.icon
                      className="w-5 h-5"
                      style={{ color: "#29C7FF" }}
                    />
                  </div>
                  <div>
                    <div className="text-[#8FA3B3] text-xs">{item.label}</div>
                    <div className="text-white text-sm font-medium">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="glass-card p-4">
              <div className="text-[#29C7FF] text-xs font-semibold uppercase tracking-widest mb-2">
                Global Offices
              </div>
              {[
                "Kathmandu, Nepal",
                "Mumbai, India",
                "Singapore",
                "London, UK",
                "New York, USA",
              ].map((city) => (
                <div
                  key={city}
                  className="flex items-center gap-2 py-1.5 border-b border-[#1E3444] last:border-0"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#29C7FF]" />
                  <span className="text-[#A9B8C6] text-xs">{city}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="glass-card p-10 flex flex-col items-center justify-center text-center min-h-[400px]">
                <CheckCircle
                  className="w-16 h-16 mb-4"
                  style={{ color: "#29C7FF" }}
                />
                <h3 className="text-white font-bold text-2xl mb-2">
                  Message Sent!
                </h3>
                <p className="text-[#A9B8C6] text-sm">
                  Thank you for contacting us. Our team will reach out within 24
                  hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-[#29C7FF] text-sm hover:text-white transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card p-8 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-[#A9B8C6] text-xs mb-1.5 block"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={inputClass}
                      style={inputStyle}
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-[#A9B8C6] text-xs mb-1.5 block"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className={inputClass}
                      style={inputStyle}
                      required
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="text-[#A9B8C6] text-xs mb-1.5 block"
                    >
                      Company
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Your Company"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="text-[#A9B8C6] text-xs mb-1.5 block"
                    >
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+977 XXXXXXXXXX"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-service"
                    className="text-[#A9B8C6] text-xs mb-1.5 block"
                  >
                    Service Interest
                  </label>
                  <select
                    id="contact-service"
                    name="serviceInterest"
                    value={form.serviceInterest}
                    onChange={handleChange}
                    className={inputClass}
                    style={{
                      ...inputStyle,
                      color: form.serviceInterest ? "white" : "#4A6B7A",
                    }}
                  >
                    <option value="">Select a service...</option>
                    {serviceOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-[#A9B8C6] text-xs mb-1.5 block"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    rows={4}
                    className={`${inputClass} resize-none`}
                    style={inputStyle}
                    required
                  />
                </div>
                {error && <div className="text-red-400 text-sm">{error}</div>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl font-semibold text-white text-sm transition-all duration-300 hover:scale-[1.01] disabled:opacity-60"
                  style={{
                    background: "linear-gradient(135deg, #1E8EA6, #17B7C8)",
                    boxShadow: "0 0 20px rgba(41,199,255,0.3)",
                  }}
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
