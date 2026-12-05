import { AfterViewInit, Component, HostListener, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit, OnDestroy {
  activeSection: string | null = null;
  menuOpen = false;
  private sectionObserver?: IntersectionObserver;

  ngAfterViewInit(): void {
    const sections = document.querySelectorAll<HTMLElement>('.home-page section');

    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 },
    );

    sections.forEach((section) => this.sectionObserver?.observe(section));
    this.updateActiveSection();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateActiveSection();
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
    this.closeMenu();
  }

  private updateActiveSection(): void {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.home-page section[id]'));
    const navigationOffset = 110;
    const reachedPageEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    if (reachedPageEnd) {
      this.activeSection = sections.at(-1)?.id ?? null;
      return;
    }

    const currentSection = sections
      .filter((section) => section.getBoundingClientRect().top <= navigationOffset)
      .at(-1);

    this.activeSection = currentSection?.id ?? null;
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
  }

}
