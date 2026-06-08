// components
import ScrollProgress from 'src/components/scroll-progress';
// _mock
import { _testimonials, _brands, _galleryImgs } from 'src/_mock';
//
import {
  HomeHero,
  HomeProcess,
  HomeFeaturedProducts,
  HomeAbout,
  HomeFAQs,
  HomeContact,
  HomeBrands,
  HomeTestimonial,
  HomeGallery,
} from '../components';

// ----------------------------------------------------------------------

export default function HomeView() {
  return (
    <>
      <ScrollProgress />

      <HomeHero />

      <HomeBrands brands={_brands} />

      <HomeAbout />

      <HomeProcess />

      <HomeFeaturedProducts />

      <HomeTestimonial testimonials={_testimonials} />

      <HomeGallery images={_galleryImgs} />

      <HomeFAQs />

      <HomeContact />
    </>
  );
}
