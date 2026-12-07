import banner1 from '../data/banner1.jpg';

export default function Banner() {
  return (
    <section className="hero-carousel" id="home">
      <div
        className="hero-image"
        style={{ backgroundImage: `url(${banner1})` }}
      />
    </section>
  );
}
