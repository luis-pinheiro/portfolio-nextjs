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
          <div className="relative p-1 rounded-full bg-gradient-to-tr from-nord10 via-nord8 to-nord9 shadow-glow-lg">
            <Image
              src="/images/profile1.png"
              alt="Picture of the author"
              className="rounded-full border-4 border-white dark:border-nord0"
              width={160}
              height={160}
            />
          </div>
        </motion.div>

        <CardFolio classes="mb-10 w-full">
          <div className="flex flex-col w-full h-full justify-evenly">
            <div className="grid w-full h-full mx-auto place-items-center">
              <div className="mt-12 md:mt-24 space-y-6">
                <h1 className="text-nord3 text-5xl md:text-7xl xl:text-8xl font-display font-extrabold tracking-tight dark:text-gray-100 drop-shadow-lg">
                  {t('common:greeting')}
                </h1>
              </div>

              <div className="flex justify-center w-full text-lg md:text-xl text-center dark:text-gray-300 text-nord3 font-light mt-6">
                <p className="max-w-3xl px-6 my-auto leading-relaxed">{t('common:intro')}</p>
              </div>

              <div className="flex justify-center w-full mt-10">
                <Link href="/contact">
                  <button className="relative px-8 py-4 text-lg font-bold text-white transition-all transform rounded-full shadow-lg bg-gradient-to-r from-nord10 to-nord9 hover:scale-105 hover:shadow-glow hover:translate-y-[-2px] focus:ring-4 focus:ring-nord9/50">
                    Hire Me
                  </button>
                </Link>
              </div>

              <div className="flex flex-row flex-wrap content-around justify-center w-full gap-8 px-5 mt-12 text-2xl md:text-3xl">
                <IconLink
                  delay="animate__delay-4s"
                  to="/about"
                  icon="fas fa-user-circle"
                  title={t('common:pages.about')}
                />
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
