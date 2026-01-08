import Link from 'next/link';
import '@fortawesome/fontawesome-free/css/all.css';
import useTranslation from 'next-translate/useTranslation';
import { motion } from 'framer-motion';

const CardHeader = ({ icon, title }) => {
  let { t } = useTranslation();
  return (
    <header
      className="fixed top-0 left-0 w-full z-60"
      style={{
        background: 'linear-gradient(135deg, var(--color-primary-700), var(--color-primary-600))',
        boxShadow: 'var(--shadow-lg)'
      }}
    >
      <div className="container flex items-center flex-1 p-2 mx-auto mt-0">
        <div className="inline-flex justify-start ml-0">
          <Link href="/">
            <motion.span
              className="btn btn-secondary flex items-center"
              style={{
                borderRadius: 'var(--radius-full)',
                background: 'var(--bg-secondary)',
                color: 'var(--text-primary)'
              }}
              whileHover={{ scale: 1.05 }}
              transition={{
                type: 'spring',
                stiffness: 500,
              }}
            >
              <i className="mr-2 text-lg fas fa-arrow-left"></i> {t('common:goBackButton')}
            </motion.span>
          </Link>
        </div>
        <div className="flex items-center justify-center flex-1 font-medium lg:w-1/5 title-font md:mb-0">
          <p className="h5 text-white uppercase">
            <i className={`${icon} mr-2 my-auto`}></i>
            {title}
          </p>
        </div>
        <div className="inline-flex justify-end mr-0">
          <Link href="/contact">
            <motion.span
              className="btn btn-accent flex items-center"
              style={{
                borderRadius: 'var(--radius-full)'
              }}
              whileHover={{ scale: 1.05 }}
              transition={{
                type: 'spring',
                stiffness: 500,
              }}
            >
              <i className="mr-2 fas fa-paper-plane"></i> {t('common:hireMe')}
            </motion.span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default CardHeader;
