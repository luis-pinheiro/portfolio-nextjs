import useTranslation from 'next-translate/useTranslation';

export default function ContactForm(props) {
  let { t } = useTranslation();

  const labelStyle = {
    color: 'var(--text-primary)',
    marginBottom: 'var(--space-2)'
  };

  return (
    <form
      name="contact"
      action="/success"
      method="POST"
      data-netlify="true"
      className="w-full mx-auto"
      style={{ padding: 'var(--space-8)' }}
    >
      <div className="grid grid-cols-1" style={{ gap: 'var(--space-6)' }}>
        <input type="hidden" name="form-name" value="contact" />

        {/* Name Field */}
        <div className="block">
          <label htmlFor="yourname" className="label" style={labelStyle}>
            {props.name}
          </label>
          <input
            type="text"
            name="name"
            id="yourname"
            required
            className="input"
          />
        </div>

        {/* Email Field */}
        <div className="block">
          <label htmlFor="youremail" className="label" style={labelStyle}>
            {props.email}
          </label>
          <input
            type="email"
            name="email"
            id="youremail"
            required
            className="input"
          />
        </div>

        {/* Service Interest Select */}
        <div className="block">
          <label htmlFor="serviceInterest" className="label" style={labelStyle}>
            {t('common:serviceInterest')}
          </label>
          <select
            name="serviceInterest"
            id="serviceInterest"
            className="input select"
          >
            <option value="general">General Inquiry</option>
            <option value="shopify">{t('common:serviceList.shopify.title')}</option>
            <option value="headless">{t('common:serviceList.headless.title')}</option>
            <option value="wordpress">{t('common:serviceList.wordpress.title')}</option>
          </select>
        </div>

        {/* Message Field */}
        <div className="block">
          <label htmlFor="yourmessage" className="label" style={labelStyle}>
            {props.message}
          </label>
          <textarea
            name="message"
            id="yourmessage"
            required
            className="input textarea"
            rows={5}
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="block">
          <button
            type="submit"
            className="btn btn-lg btn-primary w-full max-w-md mx-auto"
          >
            {props.send}
          </button>
        </div>
      </div>
    </form>
  );
}

export function getServerSideProps() {
  return { props: {} };
}
