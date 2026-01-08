import { NextSeo, SocialProfileJsonLd } from 'next-seo';
import Link from 'next/link';
import { PlayContext } from './_app';
import CardFolio from './../components/CardFolio';
import IconLink from '../components/IconLink';
import SocialLinks from './../components/SocialLinks';
import '@fortawesome/fontawesome-free/css/all.css';
import AllPagesLayout from './../layouts/allPagesLayout';
import useTranslation from 'next-translate/useTranslation';

import Image from 'next/image';
import { motion } from 'framer-motion';

import ServicesSection from '../components/ServicesSection';

const Home = () => {
  let { t } = useTranslation();

  const imgVariants = {
    initial: {
      opacity: 0,
    },
    animate: {
      opacity: 1,
    },
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <NextSeo
        title="Luis Pinheiro | E-commerce Developer"
        description={t('common:intro')}
        canonical="https://luispinheiro.dev/"
        openGraph={{
          url: 'https://luispinheiro.dev/',
          title: 'Luis Pinheiro | E-commerce Developer',
          description: t('common:intro'),
          images: [
            {
              url: 'https://luispinheiro.dev/images/profile1.png',
              width: 150,
              height: 150,
              alt: 'Luis Pinheiro Profile',
            },
          ],
        }}
      />
      <SocialProfileJsonLd
        type="Person"
        name="Luis Pinheiro"
        url="https://luispinheiro.dev"
        sameAs={[
          'https://www.linkedin.com/in/luis-pinheiro',
          'https://github.com/luis-pinheiro',
          'https://dev.to/luispinheiro',
        ]}
      />

      <div className="grid place-items-center w-full max-w-4xl mx-auto mb-10">
        <motion.div
          className="mx-auto -mb-20 z-50"
          variants={imgVariants}
          initial="initial"
          animate="animate"
        >
          <Image
            src="/images/profile1.png"
            alt="Picture of the author"
            className="border-8 rounded-full border-opacity-90 profile-img border-nord4 dark:border-nord0"
            width={150}
            height={150}
          />
        </motion.div>

        <CardFolio classes="mb-10 w-full">
          <div className="flex flex-col w-full h-full justify-evenly">
            <div className="grid w-full h-full mx-auto place-items-center">
              <div className="mt-24 ">
                <h1 className="text-nord3 text-7xl md:text-8xl xl:text-9xl dark:text-nord6 dark:text-shadow tangerine">
                  {t('common:greeting')}
                </h1>
              </div>

              <div className="flex justify-center w-full text-base text-center dark:text-nord6 dark:text-shadow text-nord3">
                <p className="max-w-2xl px-4 my-auto">{t('common:intro')}</p>
              </div>

              <div className="flex justify-center w-full mt-8">
                <Link href="/contact">
                  <button className="px-8 py-3 text-lg font-bold text-white transition-transform transform rounded-full shadow-lg bg-nord14 hover:scale-105 hover:bg-nord13 hover:shadow-2xl">
                    Hire Me
                  </button>
                </Link>
              </div>

              <div className="flex flex-row flex-wrap content-around justify-center w-full px-5 text-2xl">
                <IconLink
                  delay="animate__delay-4s"
                  to="/about"
                  icon="fas fa-user-circle"
                  title={t('common:pages.about')}
                ></IconLink>
                <IconLink delay="animate__delay-1s" to="/work" icon="fas fa-briefcase" title={t('common:pages.work')} />
                <IconLink
                  delay="animate__delay-2s"
                  to="/#services"
                  icon="fas fa-cubes"
                  title={t('common:pages.services')}
                />
                <IconLink
                  delay="animate__delay-3s"
                  to="/contact"
                  icon="fas fa-envelope"
                  title={t('common:pages.contact')}
                />
              </div>
              <div id="social-links " className="w-full mt-10 sm:max-w-md">
                <ul className="flex flex-wrap justify-around place-content-center">
                  <li>
                    <SocialLinks icon="fab fa-linkedin" url="https://www.linkedin.com/in/luis-pinheiro" />
                  </li>
                  <li>
                    <SocialLinks icon="fab fa-dev" url="https://dev.to/luispinheiro" />
                  </li>
                  <li>
                    <SocialLinks
                      className=""
                      icon="fab fa-free-code-camp"
                      url="https://www.freecodecamp.org/luis-pinheiro"
                    />
                  </li>

                  <li>
                    <SocialLinks icon="fab fa-github" url="https://github.com/luis-pinheiro" />
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </CardFolio>
      </div>

      <div className="w-full">
        <ServicesSection />
      </div>
    </div>
  );
};

Home.Layout = AllPagesLayout;

export default Home;
