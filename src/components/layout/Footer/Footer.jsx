import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Map } from 'lucide-react';

export default function Footer({ darkMode }) {
  const styles = darkMode ? {
    bg: '#1a1a1a',
    textColor: '#ffffff',
    mutedText: '#aaaaaa',
    borderColor: '#333333',
    redAccent: '#dc2626',
    cardBg: '#2d2d2d'
  } : {
    bg: '#1f1f1f',
    textColor: '#ffffff',
    mutedText: '#cccccc',
    borderColor: '#444444',
    redAccent: '#dc2626',
    cardBg: '#2a2a2a'
  };

  const whatsappNumber = "51960135357";
  const whatsappMessage = "Hola, estoy interesado en sus repuestos automotrices";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  // Coordenadas de Lima, Perú (Centro aproximado)
  const mapLocation = "Av.+Javier+Prado+Este,+San+Isidro,+Lima,+Peru";
  const googleMapsEmbed = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62430.29449840635!2d-77.04277989999999!3d-12.0621065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c85b4f3ff5d3%3A0x4a5d8e6d8f8c8d6e!2sSan%20Isidro%2C%20Lima%2C%20Peru!5e0!3m2!1sen!2spe!4v1234567890123!5m2!1sen!2spe`;

  return (
    <footer id="footer-contacto" style={{ 
      background: styles.bg, 
      color: styles.textColor, 
      padding: '60px 20px 30px',
      borderTop: `3px solid ${styles.redAccent}`
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* ✅ SECCIÓN DE WHATSAPP CON MAPA */}
        <div style={{
          background: `linear-gradient(135deg, #25D366 0%, #128C7E 100%)`,
          borderRadius: '16px',
          padding: '40px',
          marginBottom: '50px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decoración de fondo */}
          <div style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '200px',
            height: '200px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '50%'
          }}></div>
          <div style={{
            position: 'absolute',
            bottom: '-30px',
            left: '-30px',
            width: '150px',
            height: '150px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '50%'
          }}></div>

          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
            position: 'relative',
            zIndex: 1
          }}>
            {/* Columna izquierda: WhatsApp */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontSize: '48px', 
                marginBottom: '15px',
                animation: 'pulse 2s infinite'
              }}>
                💬
              </div>
              <h2 style={{ 
                fontSize: '32px', 
                fontWeight: '800', 
                marginBottom: '15px',
                color: 'white',
                textShadow: '0 2px 4px rgba(0,0,0,0.2)'
              }}>
                ¿Necesitas ayuda?
              </h2>
              <p style={{ 
                fontSize: '18px', 
                marginBottom: '30px',
                color: 'rgba(255,255,255,0.95)',
                maxWidth: '400px',
                margin: '0 auto 30px'
              }}>
                Contáctanos por WhatsApp y te ayudaremos a encontrar el repuesto perfecto para tu vehículo
              </p>
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: 'white',
                  color: '#25D366',
                  padding: '18px 40px',
                  borderRadius: '50px',
                  fontSize: '20px',
                  fontWeight: '800',
                  textDecoration: 'none',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
                  transition: 'all 0.3s',
                  border: 'none',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.3)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)';
                }}
              >
                <span style={{ fontSize: '28px' }}>📱</span>
                <span>Chatea con nosotros</span>
              </a>
              <div style={{ 
                marginTop: '20px',
                fontSize: '16px',
                color: 'rgba(255,255,255,0.9)',
                fontWeight: '600'
              }}>
                +51 960 135 357
              </div>
            </div>

            {/* ✅ Columna derecha: MAPA DE GOOGLE */}
            <div style={{
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
              border: '4px solid rgba(255,255,255,0.2)',
              minHeight: '300px'
            }}>
              <iframe
                src={googleMapsEmbed}
                width="100%"
                height="300"
                style={{ border: 0, display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de nuestra tienda"
              ></iframe>
              
              {/* Info de ubicación sobre el mapa */}
              <div style={{
                background: 'rgba(255,255,255,0.95)',
                padding: '15px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <div style={{
                  background: '#25D366',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <MapPin size={22} color="white" />
                </div>
                <div>
                  <div style={{ 
                    fontSize: '14px', 
                    fontWeight: '700',
                    color: '#25D366',
                    marginBottom: '4px'
                  }}>
                    📍 Visítanos
                  </div>
                  <div style={{ 
                    fontSize: '13px', 
                    color: '#333',
                    lineHeight: '1.4'
                  }}>
                    Av. Principal 123, San Isidro, Lima, Perú
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contenido principal del footer */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '40px',
          marginBottom: '40px'
        }}>
          
          {/* Columna 1 - Sobre nosotros */}
          <div>
            <h3 style={{ 
              fontSize: '20px', 
              marginBottom: '20px', 
              color: styles.redAccent,
              fontWeight: '700'
            }}>
              Sobre Nosotros
            </h3>
            <p style={{ 
              lineHeight: '1.8', 
              color: styles.mutedText,
              fontSize: '15px'
            }}>
              Especialistas en repuestos automotrices con más de 30 años de experiencia en el mercado peruano. 
              Calidad garantizada en cada producto.
            </p>
            <div style={{ 
              display: 'flex', 
              gap: '15px', 
              marginTop: '20px' 
            }}>
              <a 
                href="#" 
                style={{ 
                  color: styles.mutedText,
                  transition: 'color 0.3s'
                }}
                onMouseOver={(e) => e.currentTarget.style.color = styles.redAccent}
                onMouseOut={(e) => e.currentTarget.style.color = styles.mutedText}
              >
                <Facebook size={24} />
              </a>
              <a 
                href="#" 
                style={{ 
                  color: styles.mutedText,
                  transition: 'color 0.3s'
                }}
                onMouseOver={(e) => e.currentTarget.style.color = styles.redAccent}
                onMouseOut={(e) => e.currentTarget.style.color = styles.mutedText}
              >
                <Instagram size={24} />
              </a>
              <a 
                href="#" 
                style={{ 
                  color: styles.mutedText,
                  transition: 'color 0.3s'
                }}
                onMouseOver={(e) => e.currentTarget.style.color = styles.redAccent}
                onMouseOut={(e) => e.currentTarget.style.color = styles.mutedText}
              >
                <Twitter size={24} />
              </a>
            </div>
          </div>

          {/* Columna 2 - Enlaces rápidos */}
          <div>
            <h3 style={{ 
              fontSize: '20px', 
              marginBottom: '20px', 
              color: styles.redAccent,
              fontWeight: '700'
            }}>
              Enlaces Rápidos
            </h3>
            <ul style={{ 
              listStyle: 'none', 
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              {['Inicio', 'Catálogo', 'Marcas', 'Ofertas', 'Blog', 'FAQs'].map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    style={{ 
                      color: styles.mutedText,
                      textDecoration: 'none',
                      fontSize: '15px',
                      transition: 'all 0.3s',
                      display: 'inline-block'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.color = styles.redAccent;
                      e.currentTarget.style.paddingLeft = '5px';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.color = styles.mutedText;
                      e.currentTarget.style.paddingLeft = '0';
                    }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3 - Información de contacto */}
          <div>
            <h3 style={{ 
              fontSize: '20px', 
              marginBottom: '20px', 
              color: styles.redAccent,
              fontWeight: '700'
            }}>
              Contacto
            </h3>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '15px' 
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                gap: '12px',
                color: styles.mutedText,
                fontSize: '15px'
              }}>
                <MapPin size={20} color={styles.redAccent} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Av. Principal 123, San Isidro, Lima, Perú</span>
              </div>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px',
                color: styles.mutedText,
                fontSize: '15px'
              }}>
                <Phone size={20} color={styles.redAccent} style={{ flexShrink: 0 }} />
                <span>+51 960 135 357</span>
              </div>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px',
                color: styles.mutedText,
                fontSize: '15px'
              }}>
                <Mail size={20} color={styles.redAccent} style={{ flexShrink: 0 }} />
                <span>info@repuestos.com</span>
              </div>
            </div>

            {/* Horario de atención */}
            <div style={{ 
              marginTop: '25px',
              padding: '15px',
              background: styles.cardBg,
              borderRadius: '8px',
              border: `1px solid ${styles.borderColor}`
            }}>
              <h4 style={{ 
                fontSize: '16px', 
                marginBottom: '10px',
                color: styles.textColor,
                fontWeight: '600'
              }}>
                Horario de Atención
              </h4>
              <p style={{ 
                color: styles.mutedText,
                fontSize: '14px',
                lineHeight: '1.6',
                margin: 0
              }}>
                Lun - Vie: 8:00 AM - 7:00 PM<br/>
                Sábados: 9:00 AM - 6:00 PM<br/>
                Domingos: Cerrado
              </p>
            </div>
          </div>

          {/* Columna 4 - Newsletter */}
          <div>
            <h3 style={{ 
              fontSize: '20px', 
              marginBottom: '20px', 
              color: styles.redAccent,
              fontWeight: '700'
            }}>
              Newsletter
            </h3>
            <p style={{ 
              color: styles.mutedText,
              marginBottom: '20px',
              fontSize: '15px',
              lineHeight: '1.6'
            }}>
              Suscríbete y recibe ofertas exclusivas y novedades
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input 
                type="email" 
                placeholder="Tu correo electrónico"
                style={{
                  padding: '12px 15px',
                  borderRadius: '8px',
                  border: `1px solid ${styles.borderColor}`,
                  background: styles.cardBg,
                  color: styles.textColor,
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
              <button style={{
                background: styles.redAccent,
                color: 'white',
                padding: '12px 20px',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '15px',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#b91c1c';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = styles.redAccent;
                e.currentTarget.style.transform = 'translateY(0)';
              }}
              >
                Suscribirse
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div style={{ 
          borderTop: `1px solid ${styles.borderColor}`,
          paddingTop: '30px',
          textAlign: 'center',
          color: styles.mutedText,
          fontSize: '14px'
        }}>
          <p style={{ margin: 0 }}>
            © 2024 Repuestos Automotrices. Todos los derechos reservados.
          </p>
          <p style={{ margin: '10px 0 0', fontSize: '13px' }}>
            Diseñado con ❤️ en Perú
          </p>
        </div>
      </div>

      {/* ✅ Animación para el emoji de WhatsApp */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
      `}</style>
    </footer>
  );
}