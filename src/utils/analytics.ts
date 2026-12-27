export const GA_MEASUREMENT_ID = "G-3H6JE7QV9Y";

type EventParamValue = string | number | boolean;
type EventParams = Record<string, EventParamValue>;

function sendGtagEvent(eventName: string, params?: EventParams) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  try {
    if (params) {
      window.gtag("event", eventName, params);
    } else {
      window.gtag("event", eventName);
    }
  } catch {
    // Never interrupt site interactions if analytics is blocked or unavailable.
  }
}

export function trackPageView(pathname: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const safePath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const safeLocation = `${window.location.origin}${safePath}`;
  try {
    window.gtag("set", {
      page_path: safePath,
      page_location: safeLocation,
    });
  } catch {
    // Never interrupt site interactions if analytics is blocked or unavailable.
  }
  sendGtagEvent("page_view", {
    page_path: safePath,
    page_location: safeLocation,
    page_title: document.title,
  });
}

export type DemoSource = "hero_cta" | "featured_card" | "showcase_slider";

export function trackDemoOpen(source: DemoSource) {
  sendGtagEvent("demo_open", {
    demo_name: "shineline_detail_co",
    source,
  });
}

export type PackageSelectionSource = "pricing_section" | "services_section" | "contact_form";

export function trackPackageSelected(packageName: string, source: PackageSelectionSource) {
  sendGtagEvent("package_selected", {
    package_name: packageName,
    selection_source: source,
  });
}

export type ConsultationPreference = "Virtual" | "In-person South Florida" | "Not sure";

export function trackInquirySubmitted(params: {
  packageName: string;
  consultationPreference: ConsultationPreference;
}) {
  const baseParams: EventParams = {
    form_id: "contact_inquiry",
    package_name: params.packageName,
    consultation_preference: params.consultationPreference,
  };

  sendGtagEvent("quote_requested", baseParams);

  if (
    params.consultationPreference === "Virtual" ||
    params.consultationPreference === "In-person South Florida"
  ) {
    sendGtagEvent("consultation_requested", baseParams);
  }

  sendGtagEvent("generate_lead", baseParams);
}
