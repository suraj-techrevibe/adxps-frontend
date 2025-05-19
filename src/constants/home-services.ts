type HomeService = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link: {
    name: string;
    href: string;
    target: string;
  };
};

export const homeServices: HomeService[] = [
  {
    id: "1",
    title: "Travel & Bookings",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates qui odit corporis, possimus voluptatum non? Ipsum obcaecati at eligendi amet doloremque eaque, ipsa vel inventore atque, necessitatibus ab aut debitis architecto, illum quis! Modi adipisci, ipsam, corrupti totam unde quaerat voluptate, veritatis nulla facere amet ullam sed illum placeat eligendi.",
    imageUrl: "/images/home/services/travel.jpg",
    link: {
      name: "Book a flight",
      href: "/travel",
      target: "_self",
    },
  },
  {
    id: "2",
    title: "Consultancy",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates qui odit corporis, possimus voluptatum non? Ipsum obcaecati at eligendi amet doloremque eaque, ipsa vel inventore atque, necessitatibus ab aut debitis architecto, illum quis! Modi adipisci, ipsam, corrupti totam unde quaerat voluptate, veritatis nulla facere amet ullam sed illum placeat eligendi.",
    imageUrl: "/images/home/services/consultancy.jpg",
    link: {
      name: "Connect to expert",
      href: "/consultancy",
      target: "_self",
    },
  },
  {
    id: "3",
    title: "Tax Return",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates qui odit corporis, possimus voluptatum non? Ipsum obcaecati at eligendi amet doloremque eaque, ipsa vel inventore atque, necessitatibus ab aut debitis architecto, illum quis! Modi adipisci, ipsam, corrupti totam unde quaerat voluptate, veritatis nulla facere amet ullam sed illum placeat eligendi.",
    imageUrl: "/images/home/services/tax-return.jpg",
    link: {
      name: "Book a meeting",
      href: "/tax-return",
      target: "_self",
    },
  },
  {
    id: "4",
    title: "Remittance",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates qui odit corporis, possimus voluptatum non? Ipsum obcaecati at eligendi amet doloremque eaque, ipsa vel inventore atque, necessitatibus ab aut debitis architecto, illum quis! Modi adipisci, ipsam, corrupti totam unde quaerat voluptate, veritatis nulla facere amet ullam sed illum placeat eligendi.",
    imageUrl: "/images/home/services/remit.jpg",
    link: {
      name: "Send money",
      href: "/remit",
      target: "_self",
    },
  },
  {
    id: "5",
    title: "Events",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates qui odit corporis, possimus voluptatum non? Ipsum obcaecati at eligendi amet doloremque eaque, ipsa vel inventore atque, necessitatibus ab aut debitis architecto, illum quis! Modi adipisci, ipsam, corrupti totam unde quaerat voluptate, veritatis nulla facere amet ullam sed illum placeat eligendi.",
    imageUrl: "/images/home/services/events.jpg",
    link: {
      name: "Book now",
      href: "/events",
      target: "_self",
    },
  },
  {
    id: "6",
    title: "IT Solutions",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates qui odit corporis, possimus voluptatum non? Ipsum obcaecati at eligendi amet doloremque eaque, ipsa vel inventore atque, necessitatibus ab aut debitis architecto, illum quis! Modi adipisci, ipsam, corrupti totam unde quaerat voluptate, veritatis nulla facere amet ullam sed illum placeat eligendi.",
    imageUrl: "/images/home/services/it-solution.jpg",
    link: {
      name: "Hire now",
      href: "/it-solutions",
      target: "_self",
    },
  },
];
