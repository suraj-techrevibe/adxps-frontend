type Testimonial = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
};

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Lena Marquez",
    role: "Product Manager at Brighthive",
    avatar: "",
    quote:
      "The platform streamlined our entire work asdf adsf sdf flow. What used to take three tools now takes one, and the clarity it brought to our team’s process  asd asdfasd asdwas immediate.",
    rating: 5,
  },
  {
    id: "2",
    name: "Jordan Quinn",
    role: "Freelance Designer",
    avatar: "",
    quote:
      "I didn’t expect software asdfa nhsd fasd to feel asdf asds adf asdf asdf  this intui astasd ive. It asdh asasdfreed me from tedious admin work and let ytjety rtwrkme focus on  design again.",
    rating: 4,
  },
  {
    id: "3",
    name: "Dr. Samuel Imani",
    role: "Research Lead at Nova Analytics",
    avatar: "",
    quote:
      "Data handling used to be a chore. fa sdfa sfasdf asdf asdfasdf asdfasdfasdf This system turned it into something almost elegant. The accuracy and speed still su i rock you rock rprise me.",
    rating: 5,
  },
  {
    id: "4",
    name: "Priya Das",
    role: "Founder, Root & Circuit",
    avatar: "",
    quote:
      "Scaling a small business is chaos. T asdf. akjadjk his toa sdf ol gave asdf me structure without getting in the way. It’s like having an ext ra te am memb erasdf who never s asd asd leeps.",
    rating: 5,
  },
  {
    id: "5",
    name: "Elliot Crane",
    role: "Operations Director at FreightFlow",
    avatar: "",
    quote:
      "Reliability mata sdf asdf ters masda asd asd ore than flash in lo asdf asdfas gistics. This solution delivered both—steady perform ance asdf and though asdft fuasd asdff al design.",
    rating: 4,
  },
];

export { testimonials, type Testimonial };
