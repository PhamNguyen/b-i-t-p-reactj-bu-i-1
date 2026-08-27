import Header from './Header';
import Banner from './Banner';
import Item from './Item';
import Footer from './Footer';

export default function BaiTapThucHanhLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <main className="flex-grow-1">
        <div className="container py-4 py-md-5">
          <Banner />

          <section id="services">
            <div className="row g-3 g-lg-4">
              <Item />
              <Item />
              <Item />
              <Item />
            </div>
          </section>

          <div id="about"></div>
          <div id="contact"></div>
        </div>
      </main>

      <Footer />
    </div>
  );
}