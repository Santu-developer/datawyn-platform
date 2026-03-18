import { useEffect, useRef } from "react";

function Navbar() {
  const headerRef = useRef(null);

  useEffect(() => {
    const toggleScrolled = () => {
      const selectHeader = headerRef.current;
      if (!selectHeader) return;

      if (
        !selectHeader.classList.contains("scroll-up-sticky") &&
        !selectHeader.classList.contains("sticky-top") &&
        !selectHeader.classList.contains("fixed-top")
      ) {
        return;
      }

      if (window.scrollY > 100) {
        document.body.classList.add("scrolled");
      } else {
        document.body.classList.remove("scrolled");
      }
    };

    const mobileNavToggleBtn = document.querySelector(".mobile-nav-toggle");

    const mobileNavToogle = () => {
      document.body.classList.toggle("mobile-nav-active");
      if (mobileNavToggleBtn) {
        mobileNavToggleBtn.classList.toggle("bi-list");
        mobileNavToggleBtn.classList.toggle("bi-x");
      }
    };

    const navLinks = document.querySelectorAll("#navmenu a");
    const onNavLinkClick = () => {
      if (document.querySelector(".mobile-nav-active")) {
        mobileNavToogle();
      }
    };

    const dropdownToggles = document.querySelectorAll(
      ".navmenu .toggle-dropdown",
    );
    const dropdownHandlers = [];

    dropdownToggles.forEach((toggleDropdown) => {
      const onDropdownClick = (e) => {
        e.preventDefault();
        toggleDropdown.parentNode.classList.toggle("active");
        toggleDropdown.parentNode.nextElementSibling.classList.toggle(
          "dropdown-active",
        );
        e.stopImmediatePropagation();
      };

      toggleDropdown.addEventListener("click", onDropdownClick);
      dropdownHandlers.push({
        element: toggleDropdown,
        handler: onDropdownClick,
      });
    });

    document.addEventListener("scroll", toggleScrolled);
    window.addEventListener("load", toggleScrolled);
    if (mobileNavToggleBtn) {
      mobileNavToggleBtn.addEventListener("click", mobileNavToogle);
    }
    navLinks.forEach((navLink) =>
      navLink.addEventListener("click", onNavLinkClick),
    );

    toggleScrolled();

    return () => {
      document.removeEventListener("scroll", toggleScrolled);
      window.removeEventListener("load", toggleScrolled);
      if (mobileNavToggleBtn) {
        mobileNavToggleBtn.removeEventListener("click", mobileNavToogle);
      }
      navLinks.forEach((navLink) =>
        navLink.removeEventListener("click", onNavLinkClick),
      );
      dropdownHandlers.forEach(({ element, handler }) =>
        element.removeEventListener("click", handler),
      );

      document.body.classList.remove("mobile-nav-active");
      if (mobileNavToggleBtn) {
        mobileNavToggleBtn.classList.add("bi-list");
        mobileNavToggleBtn.classList.remove("bi-x");
      }
      document.body.classList.remove("scrolled");
    };
  }, []);

  return (
    <header
      id="header"
      className="header d-flex align-items-center sticky-top"
      ref={headerRef}
    >
      <div className="header-container container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
        <a
          href="index.html"
          className="logo d-flex align-items-center me-auto me-xl-0"
        >
          <h1 className="sitename">DataWyn</h1>
        </a>

        <nav id="navmenu" className="navmenu">
          <ul>
            <li>
              <a href="#hero" className="active">
                Home
              </a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#portfolio">Portfolio</a>
            </li>
            <li>
              <a href="#team">Team</a>
            </li>

            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
          <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
        </nav>

        <a className="btn-getstarted" href="#about">
          Get Started
        </a>
      </div>
    </header>
  );
}

export default Navbar;
