"use client";

import { useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";
import VideoModal from "@/components/VideoModal";
import LightboxModal, { type LightboxItem } from "@/components/LightboxModal";
import FloatingActions from "@/components/FloatingActions";
import Chatbot from "@/components/chatbot/Chatbot";
import { SiteChromeProvider } from "@/components/siteChrome";
import { siteContent } from "@/data/siteContent";

/**
 * Shared marketing chrome for the homepage and SEO routes.
 * Homepage content stays full-bleed; inner pages clear the fixed navbar.
 */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [enquiryTitle, setEnquiryTitle] = useState("Enquire about Vanae");
  const [enquiryFormTitle, setEnquiryFormTitle] = useState("Your enquiry");
  const enquiryTriggerRef = useRef<HTMLButtonElement | null>(null);
  const floatingEnquiryRef = useRef<HTMLButtonElement>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxTriggerRef = useRef<HTMLElement | null>(null);

  const chrome = useMemo(
    () => ({
      openEnquiry: (
        formTitle: string = "Your enquiry",
        options?: { isRegister?: boolean; trigger?: HTMLButtonElement | null }
      ) => {
        enquiryTriggerRef.current =
          options?.trigger ??
          floatingEnquiryRef.current ??
          enquiryTriggerRef.current;
        setEnquiryTitle("Enquire about Vanae");
        setEnquiryFormTitle(formTitle);
        setIsEnquiryOpen(true);
      },
      openLightbox: (
        items: LightboxItem[],
        index: number,
        trigger: HTMLElement | null
      ) => {
        lightboxTriggerRef.current = trigger;
        setLightboxItems(items);
        setLightboxIndex(index);
      },
      openVideo: () => setIsVideoOpen(true),
    }),
    []
  );

  return (
    <SiteChromeProvider value={chrome}>
      <div className="min-h-screen bg-forest-nearBlack text-white">
        <Navbar
          onOpenRegister={() =>
            chrome.openEnquiry("Register Now", { isRegister: true })
          }
        />

        <div className={isHome ? undefined : "pt-[6.5rem] md:pt-[7.5rem]"}>
          {children}
        </div>

        <Footer
          onOpenEnquiry={(trigger) =>
            chrome.openEnquiry("Your enquiry", { trigger })
          }
        />

        <EnquiryModal
          isOpen={isEnquiryOpen}
          onClose={() => setIsEnquiryOpen(false)}
          title={enquiryTitle}
          formTitle={enquiryFormTitle}
          triggerRef={enquiryTriggerRef}
        />

        <VideoModal
          isOpen={isVideoOpen}
          onClose={() => setIsVideoOpen(false)}
          videoUrl={siteContent.verticalEcosystem.videoUrl}
        />

        <LightboxModal
          items={lightboxItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
          triggerRef={lightboxTriggerRef}
        />

        <FloatingActions
          onOpenEnquiry={() =>
            chrome.openEnquiry("Your enquiry", {
              trigger: floatingEnquiryRef.current,
            })
          }
          enquiryButtonRef={floatingEnquiryRef}
          isEnquiryOpen={isEnquiryOpen}
          isChatOpen={isChatOpen}
        />

        <Chatbot
          isEnquiryOpen={isEnquiryOpen}
          open={isChatOpen}
          onOpenChange={setIsChatOpen}
        />
      </div>
    </SiteChromeProvider>
  );
}
