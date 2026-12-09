import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import Opening from "./components/Opening";
import MediaSection from "./components/MediaSection";
import Gallery from "./components/Gallery";
import WeddingGift from "./components/WeddingGift";
import Rsvp from "./components/Rsvp";
import BottomNavigation from "./components/BottomNavigation";

import MusicPlayer, {
  type MusicPlayerHandle,
} from "./components/MusicPlayer";

import { wedding } from "./config";

const params = new URLSearchParams(window.location.search);

const showGift =
  params.get("gift")?.trim().toLowerCase() !== "false";

const sections = wedding.sections.filter((section) => {
  if (section.type === "gift") {
    return showGift && (
      wedding.accounts.length > 0 ||
      wedding.gift.showAddress
    );
  }

  if (section.type === "gallery") {
    return (
      wedding.gallery.enabled &&
      wedding.gallery.images.length > 0
    );
  }

  if (section.type === "rsvp") {
    return wedding.rsvp.enabled;
  }

  return true;
});

const navigationItems = wedding.navigation.items.filter(
  (item) => sections.some(
    (section) => section.id === item.id
  )
);

const hasNavigation =
  wedding.navigation.enabled &&
  navigationItems.length > 0;

const themeStyle = {
  "--primary-color": wedding.theme.primary,
  "--secondary-color": wedding.theme.secondary,
  "--background-color": wedding.theme.background,
  "--text-color": wedding.theme.text,
  "--accent-color": wedding.theme.accent,
  "--active-color": wedding.theme.active,
  "--border-color": wedding.theme.border,
  "--input-background": wedding.theme.inputBackground,
  "--input-text": wedding.theme.inputText,
  "--navigation-color": wedding.theme.navigation,
  "--navigation-text": wedding.theme.navigationText,
  "--button-color": wedding.theme.button,
  "--button-text": wedding.theme.buttonText,
  "--width": wedding.theme.maxWidth,

  "--nav-height": hasNavigation ? "60px" : "0px",

  "--wedding-background": wedding.background
    ? `url("${wedding.background}")`
    : "none",
} as CSSProperties;

export default function App() {
  const [opened, setOpened] = useState(
    !wedding.opening.enabled
  );

  const [active, setActive] = useState("home");

  const musicRef = useRef<MusicPlayerHandle>(null);

  const mainRef = useRef<HTMLElement>(null);

  const guest =
    (params.get("to") || "")
      .trim()
      .slice(0, 120) ||
    wedding.opening.defaultGuest;

  function openInvitation() {
    musicRef.current?.play();

    document.body.style.overflow = "";

    setOpened(true);

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }

  function scrollToSection(id: string) {
    const section = document.getElementById(id);

    if (!section) return;

    setActive(id);

    section.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "instant"
        : "smooth",

      block: "start",
    });
  }

  useEffect(() => {
    const previous = document.body.style.overflow;

    document.body.style.overflow =
      opened ? "" : "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [opened]);

  useEffect(() => {
    if (!opened) return;

    const elements = Array.from(
      mainRef.current?.querySelectorAll("section[id]") || []
    );

    let frameId: number | null = null;

    function updateActiveSection() {
      const center = window.innerHeight * 0.4;

      let currentId = elements[0]?.id || "home";

      for (const element of elements) {
        if (
          element.getBoundingClientRect().top <= center
        ) {
          currentId = element.id;
        }
      }

      const target =
        wedding.navigation.aliases[currentId] ||
        currentId;

      if (
        navigationItems.some(
          (item) => item.id === target
        )
      ) {
        setActive(target);
      }
    }

    function onScroll() {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(() => {
        updateActiveSection();
        frameId = null;
      });
    }

    updateActiveSection();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [opened]);

  useEffect(() => {
    if (!opened) return;

    const elements = mainRef.current?.querySelectorAll(
      ".reveal-content"
    );

    if (!("IntersectionObserver" in window)) {
      elements?.forEach((element) =>
        element.classList.add("entered")
      );

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("entered");

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
      }
    );

    elements?.forEach((element) =>
      observer.observe(element)
    );

    return () => observer.disconnect();
  }, [opened]);

  return (
    <div className="wedding-app" style={themeStyle}>
      <MusicPlayer
        ref={musicRef}
        visible={opened}
      />

      {!opened && (
        <Opening
          guest={guest}
          onOpen={openInvitation}
        />
      )}

      {opened && (
        <main
          ref={mainRef}
          className="invitation"
        >
          {sections.map((section) => {
            switch (section.type) {
              case "video":
                return (
                  <MediaSection
                    key={section.id}
                    section={section}
                    enabled={opened}
                  />
                );

              case "gallery":
                return (
                  <Gallery
                    key={section.id}
                    id={section.id}
                    background={section.background}
                  />
                );

              case "gift":
                return (
                  <WeddingGift
                    key={section.id}
                    id={section.id}
                    background={section.background}
                  />
                );

              case "rsvp":
                return (
                  <Rsvp
                    key={section.id}
                    id={section.id}
                    guest={guest}
                    background={section.background}
                  />
                );

              default:
                return null;
            }
          })}
        </main>
      )}

      {opened && hasNavigation && (
        <BottomNavigation
          items={navigationItems}
          active={active}
          onNavigate={scrollToSection}
        />
      )}
    </div>
  );
}