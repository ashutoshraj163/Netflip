import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const footerLinks = {
    'Questions? Call 1-844-505-2993': [],
    'Links 1': [
      'FAQ',
      'Investor Relations',
      'Ways to Watch',
      'Corporate Information',
      'Only on Netflix'
    ],
    'Links 2': [
      'Help Center',
      'Jobs',
      'Terms of Use',
      'Contact Us'
    ],
    'Links 3': [
      'Account',
      'Redeem Gift Cards',
      'Privacy',
      'Speed Test'
    ],
    'Links 4': [
      'Media Center',
      'Buy Gift Cards',
      'Cookie Preferences',
      'Legal Notices'
    ]
  };

  return (
    <footer className="bg-black text-gray-400 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {Object.entries(footerLinks).map(([title, links], index) => (
            <div key={index}>
              {index === 0 ? (
                <h3 className="mb-4">{title}</h3>
              ) : (
                <ul className="space-y-3">
                  {links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        to="#" 
                        className="hover:underline"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8">
          <select 
            className="bg-transparent text-white border px-4 py-1 rounded"
            defaultValue="en"
          >
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </div>

        <p className="mt-8 text-sm">
          Netflix {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
};

export default Footer;