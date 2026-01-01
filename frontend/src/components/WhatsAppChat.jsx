import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

const WhatsAppChat = () => {
  const phoneNumber = '+212612236660';
  const message = encodeURIComponent('Hello, I would like to inquire about your medical services.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <>
      {/* Chat Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 z-40 group"
        aria-label="Chat on WhatsApp"
      >
        <FontAwesomeIcon icon={faWhatsapp} className="text-2xl animate-pulse" />
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Chat with us on WhatsApp
        </span>
      </a>

      {/* Pulse Animation Ring */}
      <div className="fixed bottom-6 right-6 w-16 h-16 bg-green-500 rounded-full opacity-30 animate-ping z-30"></div>
    </>
  );
};

export default WhatsAppChat;