import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { AppRoutes } from "@/App";
import { FALLBACK_RELEASE } from "@/data/fallbackRelease";
import { I18nProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";

function renderAppAt(initialRoute: string) {
  return render(
    <ThemeProvider>
      <I18nProvider>
        <MemoryRouter initialEntries={[initialRoute]}>
          <AppRoutes />
        </MemoryRouter>
      </I18nProvider>
    </ThemeProvider>
  );
}

describe("AlgoJava website pages", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify(FALLBACK_RELEASE), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );
  });

  it("renders HomePage and switches live between English, Uzbek, and Light/Dark themes", async () => {
    window.localStorage.setItem("algojava-web-lang", "en");
    renderAppAt("/");

    expect(
      await screen.findByText(/Master Java & Algorithms/i)
    ).toBeInTheDocument();
    expect(screen.getByText("320")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "UZ" }));
    expect(
      await screen.findByText(/Java va Algoritmlarni/i)
    ).toBeInTheDocument();

    const snapImg = screen.getByAltText("Get it from the Snap Store");
    expect(snapImg).toHaveAttribute(
      "src",
      "https://snapcraft.io/en/dark/install.svg"
    );
    const msImg = screen.getAllByAltText("Download from Microsoft Store")[0];
    expect(msImg).toHaveAttribute(
      "src",
      "https://get.microsoft.com/images/en-us%20dark.svg"
    );

    const themeBtn = screen.getByRole("button", {
      name: /Rang mavzusini almashtirish/i,
    });
    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(snapImg).toHaveAttribute(
      "src",
      "https://snapcraft.io/en/light/install.svg"
    );
    expect(msImg).toHaveAttribute(
      "src",
      "https://get.microsoft.com/images/en-us%20light.svg"
    );

    fireEvent.click(screen.getByRole("tab", { name: /macOS/i }));
    expect(
      screen.getByText("xattr -cr /Applications/AlgoJava.app")
    ).toBeInTheDocument();
  });

  it("renders DownloadPage with Windows, Linux, macOS ad-hoc guide, and SHA-256 verification", async () => {
    window.localStorage.setItem("algojava-web-lang", "en");
    renderAppAt("/download");

    expect(
      await screen.findByRole("heading", { name: "Download AlgoJava" })
    ).toBeInTheDocument();
    expect(screen.getByText("AlgoJava_1.4.0_x64-setup.exe")).toBeInTheDocument();
    expect(screen.getByText("AlgoJava_1.4.0_amd64.AppImage")).toBeInTheDocument();
    expect(screen.getByText("AlgoJava_1.4.0_universal.dmg")).toBeInTheDocument();
    expect(
      screen.getByText("xattr -cr /Applications/AlgoJava.app")
    ).toBeInTheDocument();
    expect(screen.getByText("sudo snap install algojava")).toBeInTheDocument();
    const msLinks = screen.getAllByRole("link", {
      name: /Download from Microsoft Store/i,
    });
    expect(msLinks[0]).toHaveAttribute(
      "href",
      "https://apps.microsoft.com/detail/9N59HT283LZH"
    );
    const snapLinks = screen.getAllByRole("link", {
      name: /Get it from the Snap Store/i,
    });
    expect(snapLinks[0]).toHaveAttribute("href", "https://snapcraft.io/algojava");
    expect(screen.getByText(/Verify Download Integrity/i)).toBeInTheDocument();
  });

  it("renders JDK Guide, Changelog, and Privacy Policy routes cleanly", async () => {
    window.localStorage.setItem("algojava-web-lang", "en");
    const { unmount } = renderAppAt("/docs/jdk");
    expect(
      await screen.findByRole("heading", { name: /Install Java \(JDK\)/i })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /Linux Setup/i }));
    expect(screen.getByText(/openjdk-21-jdk/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /macOS Setup/i }));
    expect(screen.getByText(/brew install --cask temurin@21/i)).toBeInTheDocument();
    unmount();

    const cl = renderAppAt("/changelog");
    expect(
      await screen.findByRole("heading", { name: "Release Changelog" })
    ).toBeInTheDocument();
    expect(screen.getByText("v1.4.0")).toBeInTheDocument();
    expect(screen.getByText("v1.3.0")).toBeInTheDocument();
    cl.unmount();

    renderAppAt("/privacy");
    expect(
      await screen.findByRole("heading", { name: "Privacy Policy" })
    ).toBeInTheDocument();
    expect(screen.getByText(/Zero Telemetry, Zero Cookies/i)).toBeInTheDocument();
  });
});
