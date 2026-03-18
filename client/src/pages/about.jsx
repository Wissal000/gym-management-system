import Navbar from "@/component/navbar";
import Footer from "@/component/footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section with Image Background */}
      <section className="relative flex-grow flex flex-col items-center justify-center text-center px-6 md:px-12 py-32">
        {/* Background Image */}
        <img
          src="/gym.jpg"
          alt="about"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Text */}
        <div className="relative z-10 text-white max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 mt-10">
            About Trainify
          </h1>
          <p className="text-lg md:text-xl leading-relaxed mt-17 text-justify">
            Welcome to <span className="font-semibold">Trainify</span> your
            all-in-one fitness platform designed to make your training journey
            simple, efficient, and enjoyable. Browse and book classes with ease,
            connect with certified professional trainers, and stay motivated
            every step of the way. Whether you’re into yoga, HIIT, strength
            training, or specialized fitness programs, Trainify empowers you to
            achieve your goals and build a healthier, stronger you. Join our
            community today and elevate your fitness experience!
          </p>
        </div>
      </section>

      <Footer className="backdrop-blur-md text-white mt-auto" />
    </div>
  );
}
