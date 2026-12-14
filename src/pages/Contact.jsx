import { useEffect, useState } from "react";
import {
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { storeConfig } from "../config/store";
import WhatsAppButton, { buildWhatsAppChatUrl } from "../components/WhatsAppButton";

export default function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    document.title = `Contact — ${storeConfig.brandName}`;
  }, []);

  const customInquiryUrl = buildWhatsAppChatUrl(
    name.trim() || message.trim()
      ? `Hello ${storeConfig.brandName}, my name is ${
          name.trim() || "a customer"
        }.\n\n${message.trim() || "I would like to ask about your handmade crochet items."}`
      : ""
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <div className="pb-6 border-b border-[#352D28]/10">
        <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
          We&apos;d Love to Hear From You
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#352D28] mt-1">
          Contact {storeConfig.brandName}
        </h1>
        <p className="text-sm sm:text-base text-[#81766C] mt-2 max-w-2xl">
          Have a question about sizing, yarn colors, gifting, or an existing order? Reach us directly on WhatsApp or connect through our social channels below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-8 items-start">
        {/* Left: Direct Channels */}
        <div className="md:col-span-6 space-y-5">
          <div className="p-6 rounded-2xl bg-[#F0EAE0]/65 border border-[#352D28]/10 space-y-4">
            <h2 className="font-serif text-xl text-[#352D28]">
              Quick WhatsApp Support
            </h2>
            <p className="text-sm text-[#81766C] leading-relaxed">
              {storeConfig.contactInfo.responseNote}
            </p>
            <WhatsAppButton
              label="Chat with Us on WhatsApp"
              className="w-full sm:w-auto"
            />
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#352D28]/10 space-y-4">
            <h2 className="font-serif text-xl text-[#352D28]">
              Store &amp; Social Information
            </h2>
            <p className="text-xs text-[#81766C] italic">
              Update these placeholders in <code className="font-mono">src/config/store.js</code>.
            </p>

            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#55443A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#81766C]">Email</p>
                  <a
                    href={`mailto:${storeConfig.socialLinks.email}`}
                    className="text-[#352D28] font-medium hover:underline break-all"
                  >
                    {storeConfig.socialLinks.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Instagram className="w-4 h-4 text-[#55443A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#81766C]">Instagram</p>
                  <a
                    href={storeConfig.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#352D28] font-medium hover:underline"
                  >
                    {storeConfig.socialLinks.instagramHandle}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Facebook className="w-4 h-4 text-[#55443A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#81766C]">Facebook</p>
                  <a
                    href={storeConfig.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#352D28] font-medium hover:underline"
                  >
                    {storeConfig.socialLinks.facebookHandle}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#55443A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#81766C]">Studio Location</p>
                  <p className="text-[#352D28]">{storeConfig.contactInfo.location}</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#55443A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#81766C]">Response Hours</p>
                  <p className="text-[#352D28]">{storeConfig.contactInfo.hours}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Right: Quick WhatsApp Message Composer */}
        <div className="md:col-span-6 p-6 sm:p-7 rounded-2xl bg-[#FAF8F4] border border-[#352D28]/10 space-y-4">
          <h2 className="font-serif text-xl text-[#352D28]">
            Send a Direct Inquiry
          </h2>
          <p className="text-sm text-[#81766C]">
            Write your message below and open it directly in WhatsApp—no account or form submission needed.
          </p>

          <div className="space-y-4 pt-1">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-[#352D28] mb-1.5"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full min-h-[44px] px-4 rounded-lg bg-[#FAF8F4] border border-[#352D28]/20 text-sm text-[#352D28] focus:outline-2 focus:outline-[#55443A]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-[#352D28] mb-1.5"
              >
                Message or Question
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about a product, custom color option, or delivery..."
                className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#352D28]/20 text-sm text-[#352D28] focus:outline-2 focus:outline-[#55443A]"
              />
            </div>

            <a
              href={customInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[46px] px-6 py-3 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Send Message on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
