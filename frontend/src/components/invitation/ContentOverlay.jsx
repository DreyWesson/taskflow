import React, {
  useState,
  useEffect,
  useRef,
  memo,
  lazy,
  Suspense,
} from "react";
import OurStorySection from "./OurStorySection";
import RSVPCallToAction from "./RSVPCallToAction";
import EventInformationAccordion from "./NewEventSection";
// import GuestSuggestionsCard from "./EventSuggestions";
// import VenueSuggestionsCard from "./VenueSuggestionsCard";
// import { eventSeedData } from "../../../utils/seedData";
import GuestSuggestions from "../GuestSuggestions/index";
import ContributionCard from "./Contibution";
import RegistryAndContribution from "./Registry";
import VenueSuggestionsCard from "./VenueSuggestionsCard";
import { eventSeedData } from "../../../utils/seedData";

// Components loaded lazily
const WeddingAttireCard = lazy(() => import("./WeddingAttireCard"));

// Loading placeholder
const SectionSkeleton = memo(() => (
  <div className="animate-pulse mb-8">
    <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
    <div className="h-32 bg-gray-100 rounded-lg shadow-sm"></div>
  </div>
));

SectionSkeleton.displayName = "SectionSkeleton";

const ContentOverlay = memo(
  ({
    contentRef,
    rsvpButtonRef,
    eventInfoRef,
    isMobile,
    isDragging,
    handleViewOptions,
  }) => {
    // For drag handling
    const dragStartRef = useRef({ y: 0, top: 0 });
    const [isDraggingHandle, setIsDraggingHandle] = useState(false);
    const overlayRef = useRef(null);

    // Use CSS custom properties for smooth animation
    useEffect(() => {
      if (!overlayRef.current) return;

      // Set initial position based on device
      const initialTop = isMobile ? "70vh" : "65vh";
      overlayRef.current.style.setProperty("--overlay-top", initialTop);

      // Add a class to control CSS transitions
      overlayRef.current.classList.add("overlay-transition");
    }, [isMobile]);

    // Handle scroll position watching with Intersection Observer instead of scroll events
    useEffect(() => {
      if (!contentRef.current || !overlayRef.current) return;

      const scrollEl = contentRef.current;
      let lastScrollTop = 0;

      const handleScroll = () => {
        // Disable transitions during scroll to prevent jumpiness
        if (isDraggingHandle) return;

        // Get current scroll position
        const scrollTop = scrollEl.scrollTop;

        // Calculate position for the overlay
        const maxScrollHeight = 300; // Point at which overlay reaches top
        const scrollRatio = Math.min(1, scrollTop / maxScrollHeight);

        // Calculate new position
        const minTop = isMobile ? 15 : 20;
        const maxTop = isMobile ? 70 : 65;
        const newTop = maxTop - scrollRatio * (maxTop - minTop);

        // Apply the new position directly to the DOM, bypassing React's state
        // This is more performant for animations
        if (overlayRef.current) {
          // Only update if significant change to improve performance
          if (Math.abs(scrollTop - lastScrollTop) > 5) {
            // Disable transitions during scroll for smoother performance
            overlayRef.current.classList.remove("overlay-transition");
            overlayRef.current.style.setProperty(
              "--overlay-top",
              `${newTop}vh`
            );
            lastScrollTop = scrollTop;
          }
        }
      };

      // Add passive scroll listener
      scrollEl.addEventListener("scroll", handleScroll, { passive: true });

      return () => {
        scrollEl.removeEventListener("scroll", handleScroll);
      };
    }, [contentRef, isMobile, isDraggingHandle]);

    // Handle manual dragging of the overlay
    const handleDragStart = (e) => {
      e.preventDefault(); // Prevent text selection

      if (!overlayRef.current) return;

      // Disable transitions during drag
      overlayRef.current.classList.remove("overlay-transition");

      setIsDraggingHandle(true);

      // Get current overlay position from computed style
      const computedStyle = window.getComputedStyle(overlayRef.current);
      const topString = computedStyle.top;
      const currentTop = (parseFloat(topString) / window.innerHeight) * 100;

      dragStartRef.current = {
        y: e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0),
        top: currentTop,
      };

      document.body.classList.add("dragging-overlay");
    };

    const handleDragMove = (e) => {
      if (!isDraggingHandle || !overlayRef.current) return;

      const clientY =
        e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0);
      const deltaY = clientY - dragStartRef.current.y;

      // Convert to vh units
      const viewportHeight = window.innerHeight;
      const deltaVh = (deltaY / viewportHeight) * 100;

      // Calculate new position with constraints
      const minTop = isMobile ? 15 : 20;
      const maxTop = isMobile ? 70 : 65;

      const newTop = Math.max(
        minTop,
        Math.min(maxTop, dragStartRef.current.top + deltaVh)
      );

      // Apply directly to style property
      overlayRef.current.style.setProperty("--overlay-top", `${newTop}vh`);
    };

    const handleDragEnd = () => {
      if (!isDraggingHandle || !overlayRef.current) return;

      setIsDraggingHandle(false);
      document.body.classList.remove("dragging-overlay");

      // Re-enable transitions
      overlayRef.current.classList.add("overlay-transition");

      // Get current position
      const computedStyle = window.getComputedStyle(overlayRef.current);
      const topString = computedStyle.top;
      const currentTop = (parseFloat(topString) / window.innerHeight) * 100;

      // Snap to expanded or collapsed if close to boundaries
      const minTop = isMobile ? 15 : 20;
      const maxTop = isMobile ? 70 : 65;
      const midPoint = (minTop + maxTop) / 2;

      let newTop;

      if (currentTop < midPoint - 5) {
        // Snap to expanded
        newTop = minTop;

        // Scroll to top when snapping to expanded
        if (contentRef.current) {
          contentRef.current.scrollTop = 0;
        }
      } else if (currentTop > midPoint + 5) {
        // Snap to collapsed
        newTop = maxTop;
      } else {
        // Keep current position
        newTop = currentTop;
      }

      // Apply final position
      overlayRef.current.style.setProperty("--overlay-top", `${newTop}vh`);
    };

    // Add window event listeners for drag
    useEffect(() => {
      const handleMove = (e) => handleDragMove(e);
      const handleEnd = () => handleDragEnd();

      if (isDraggingHandle) {
        window.addEventListener("mousemove", handleMove, { passive: false });
        window.addEventListener("mouseup", handleEnd);
        window.addEventListener("touchmove", handleMove, { passive: false });
        window.addEventListener("touchend", handleEnd);
      }

      return () => {
        window.removeEventListener("mousemove", handleMove);
        window.removeEventListener("mouseup", handleEnd);
        window.removeEventListener("touchmove", handleMove);
        window.removeEventListener("touchend", handleEnd);
      };
    }, [isDraggingHandle]);

    // Container padding classes
    const containerClasses = `${
      isMobile ? "px-5 py-6" : "px-7 py-8 max-w-3xl mx-auto"
    }`;
    const handleViewMoreSuggestions = (category) => {
      navigate(`/${category}`);
    };
    const handleViewGiftIdeas = () => {
      navigate("/registry");
    };

    const handleViewHotels = () => {
      navigate("/accommodations");
    };

    const handleViewTransport = () => {
      navigate("/transportation");
    };

    const handleViewLocalAttractions = () => {
      navigate("/attractions");
    };
    return (
      <div
        ref={(el) => {
          overlayRef.current = el;
          if (contentRef) contentRef.current = el;
        }}
        className="content-overlay absolute left-0 w-full bg-transparent overflow-y-auto z-10 no-scrollbar pb-24 overscroll-none"
        style={{
          top: "var(--overlay-top, 65vh)",
          height: "100%",
          WebkitOverflowScrolling: "touch",
          transform: "translate3d(0,0,0)", // Force GPU acceleration
        }}
      >
        {/* Drag handle */}
        <div
          className="drag-handle w-full flex justify-center pt-2 pb-6 cursor-grab select-none"
          onMouseDown={handleDragStart}
          onTouchStart={handleDragStart}
          style={{ touchAction: "none" }}
        >
          <div className="w-16 h-1.5 mt-1 bg-gray-300 rounded-full opacity-80 hover:opacity-100 transition-opacity"></div>
        </div>

        {/* Content container */}
        <div className="bg-white rounded-t-3xl text-black min-h-screen pb-24 shadow-2xl transform translate-z-0">
          <div className={containerClasses}>
            {/* Critical content - loaded immediately */}
            <OurStorySection isMobile={isMobile} />
            <RSVPCallToAction rsvpButtonRef={rsvpButtonRef} />
            <EventInformationAccordion isMobile={isMobile} />

            <Suspense fallback={<SectionSkeleton />}>
              <WeddingAttireCard onViewOptions={handleViewOptions} />
            </Suspense>
            <GuestSuggestions
              onViewGiftIdeas={handleViewGiftIdeas}
              onViewHotels={handleViewHotels}
              onViewTransport={handleViewTransport}
              onViewLocalAttractions={handleViewLocalAttractions}
            />
            {/* <ContributionCard/> */}
            <RegistryAndContribution />
            {/* <GuestSuggestionsCard
              onViewGiftIdeas={() => navigate("/registry")}
              onViewHotels={() => navigate("/accommodations")}
              onViewTransport={() => navigate("/transportation")}
              onViewLocalAttractions={() => navigate("/attractions")}
            /> */}
            <VenueSuggestionsCard
              eventData={eventSeedData}
              onViewMore={handleViewMoreSuggestions}
            />
          </div>
        </div>
      </div>
    );
  }
);

ContentOverlay.displayName = "ContentOverlay";

export default ContentOverlay;
