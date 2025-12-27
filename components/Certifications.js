import Image from 'next/image';

const Certifications = ({ title, source, link }) => {
  return (
    <div className="border">
      <a href={link}>
        <Image
          className="rounded-lg"
          src={source}
          alt={title}
          width={500}
          height={350}
          style={{ width: 'auto', height: 'auto' }}
        />
      </a>
    </div>
  );
};

export default Certifications;
