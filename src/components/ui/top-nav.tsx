import { BookOpen, GraduationCap, Info, LifeBuoy } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type SubItem = {
  href: string;
  label: string;
  description?: string;
  icon?: "BookOpen" | "LifeBuoy" | "Info" | "GraduationCap";
};

type NavLink =
  | { href: string; label: string; submenu?: false }
  | {
      label: string;
      submenu: true;
      type: "description" | "simple" | "icon";
      items: SubItem[];
    };

const navigationLinks: NavLink[] = [
  { href: "#top", label: "Home" },
  {
    label: "Programmes",
    submenu: true,
    type: "description",
    items: [
      {
        href: "#programmes",
        label: "BSc in Artificial Intelligence",
        description:
          "Master ML, neural networks, and the math underneath. Three years.",
      },
      {
        href: "#programmes",
        label: "BSc in Digital Marketing",
        description:
          "Strategy, analytics, content, and performance campaigns.",
      },
      {
        href: "#programmes",
        label: "BSc in Cyber Security",
        description: "Offense, defense, forensics, and policy in practice.",
      },
    ],
  },
  {
    label: "About",
    submenu: true,
    type: "simple",
    items: [
      { href: "#origin", label: "Our Story" },
      { href: "#why", label: "Why DMS" },
      { href: "#voices", label: "Cohort 01" },
      { href: "#fees", label: "Fees & Funding" },
    ],
  },
  {
    label: "Resources",
    submenu: true,
    type: "icon",
    items: [
      { href: "#", label: "Blog", icon: "BookOpen" },
      { href: "#", label: "FAQ", icon: "LifeBuoy" },
      { href: "#", label: "Student Portal", icon: "GraduationCap" },
      { href: "#", label: "About Us", icon: "Info" },
    ],
  },
];

const renderIcon = (name: SubItem["icon"]) => {
  const props = {
    size: 16,
    className: "text-foreground/70",
    "aria-hidden": true,
  } as const;
  switch (name) {
    case "BookOpen":
      return <BookOpen {...props} />;
    case "LifeBuoy":
      return <LifeBuoy {...props} />;
    case "Info":
      return <Info {...props} />;
    case "GraduationCap":
      return <GraduationCap {...props} />;
    default:
      return null;
  }
};

export const TopNav = () => {
  return (
    <header className="fixed left-0 right-0 top-0 z-[100] border-b border-white/10 bg-black/40 px-4 backdrop-blur-md md:px-6">
      <div className="flex h-16 items-center justify-between gap-4">
        {/* Left side */}
        <div className="flex items-center gap-2">
          {/* Mobile menu trigger */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                className="group size-8 md:hidden"
                variant="ghost"
                size="icon"
              >
                <svg
                  className="pointer-events-none"
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 12L20 12"
                    className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
                  />
                </svg>
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-64 p-1 md:hidden">
              <NavigationMenu className="max-w-none *:w-full">
                <NavigationMenuList className="flex-col items-start gap-0 md:gap-2">
                  {navigationLinks.map((link, index) => (
                    <NavigationMenuItem key={index} className="w-full">
                      {link.submenu ? (
                        <>
                          <div className="text-muted-foreground px-2 py-1.5 text-xs font-medium">
                            {link.label}
                          </div>
                          <ul>
                            {link.items.map((item, itemIndex) => (
                              <li key={itemIndex}>
                                <NavigationMenuLink
                                  href={item.href}
                                  className="py-1.5"
                                >
                                  {item.label}
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <NavigationMenuLink
                          href={link.href}
                          className="py-1.5"
                        >
                          {link.label}
                        </NavigationMenuLink>
                      )}
                      {index < navigationLinks.length - 1 &&
                        ((!link.submenu &&
                          navigationLinks[index + 1].submenu) ||
                          (link.submenu &&
                            !navigationLinks[index + 1].submenu) ||
                          (link.submenu &&
                            navigationLinks[index + 1].submenu &&
                            "type" in link &&
                            "type" in navigationLinks[index + 1] &&
                            (link as { type: string }).type !==
                              (navigationLinks[index + 1] as { type: string })
                                .type)) && (
                          <div
                            role="separator"
                            aria-orientation="horizontal"
                            className="bg-border -mx-1 my-1 h-px w-full"
                          />
                        )}
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </PopoverContent>
          </Popover>

          {/* Brand + main nav */}
          <div className="flex items-center gap-6">
            <a
              href="#top"
              className="flex items-center text-2xl font-extrabold tracking-tight"
              style={{ color: "#E1E0CC" }}
            >
              DMS<span style={{ color: "#CC785C" }}>.</span>
            </a>

            {/* Desktop navigation */}
            <div className="max-md:hidden">
              <NavigationMenu>
                <NavigationMenuList>
                  {navigationLinks.map((link, index) => (
                    <NavigationMenuItem key={index}>
                      {link.submenu ? (
                        <>
                          <NavigationMenuTrigger
                            className="bg-transparent px-2 py-1.5 font-medium hover:bg-white/5"
                            style={{ color: "rgba(225,224,204,0.75)" }}
                          >
                            {link.label}
                          </NavigationMenuTrigger>
                          <NavigationMenuContent>
                            <ul
                              className={cn(
                                "grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]",
                                link.type === "description" &&
                                  "md:grid-cols-1",
                              )}
                            >
                              {link.items.map((item, itemIndex) => (
                                <li key={itemIndex}>
                                  <NavigationMenuLink asChild>
                                    <a
                                      href={item.href}
                                      className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    >
                                      {link.type === "icon" &&
                                        "icon" in item && (
                                          <div className="flex items-center gap-2">
                                            {renderIcon(item.icon)}
                                            <div className="text-sm font-medium leading-none">
                                              {item.label}
                                            </div>
                                          </div>
                                        )}
                                      {link.type === "description" &&
                                        "description" in item && (
                                          <>
                                            <div className="text-sm font-medium leading-none">
                                              {item.label}
                                            </div>
                                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                              {item.description}
                                            </p>
                                          </>
                                        )}
                                      {link.type === "simple" && (
                                        <div className="text-sm font-medium leading-none">
                                          {item.label}
                                        </div>
                                      )}
                                    </a>
                                  </NavigationMenuLink>
                                </li>
                              ))}
                            </ul>
                          </NavigationMenuContent>
                        </>
                      ) : (
                        <NavigationMenuLink asChild>
                          <a
                            href={link.href}
                            className="px-2 py-1.5 font-medium transition-colors hover:text-white"
                            style={{ color: "rgba(225,224,204,0.75)" }}
                          >
                            {link.label}
                          </a>
                        </NavigationMenuLink>
                      )}
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
                <NavigationMenuViewport />
              </NavigationMenu>
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="text-sm hover:bg-white/5"
            style={{ color: "rgba(225,224,204,0.85)" }}
          >
            <a href="#">Sign In</a>
          </Button>
          <Button
            asChild
            size="sm"
            className="text-sm hover:opacity-90"
            style={{ backgroundColor: "#CC785C", color: "#FFFFFF" }}
          >
            <a href="#contact">Apply</a>
          </Button>
        </div>
      </div>
    </header>
  );
};
