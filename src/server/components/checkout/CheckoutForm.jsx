import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Home } from 'lucide-react';
import { validateCheckoutForm, formatPhone } from '../../utils/validators';

export default function CheckoutForm({ darkMode, formData, setFormData, onNext }) {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const styles = darkMode ? {
    inputBg: '#2d2d2d',
    inputText: '#ffffff',
    borderColor: '#444',
    errorColor: '#ef4444'
  } : {
    inputBg: '#ffffff',
    inputText: '#333',
    borderColor: '#e5e5e5',
    errorColor: '#ef4444'
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[field]) {
      const newErrors = { ...errors };
      delete newErrors[field];
      setErrors(newErrors);
    }
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validation = validateCheckoutForm(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      setTouched({
        customerName: true,
        customerEmail: true,
        customerPhone: true,
        customerAddress: true,
        customerDistrict: true
      });
      return;
    }

    onNext();
  };

  const distritos = [
    'San Isidro', 'Miraflores', 'San Borja', 'Surco', 'La Molina',
    'Barranco', 'Jesús María', 'Lince', 'Pueblo Libre', 'Magdalena',
    'San Miguel', 'Callao', 'Bellavista', 'La Victoria', 'Breña',
    'Lima Cercado', 'Rímac', 'Los Olivos', 'Independencia', 'Comas',
    'San Martín de Porres', 'Ate', 'Santa Anita', 'El Agustino', 'Otro'
  ];

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h3 style={{ 
        fontSize: '20px', 
        fontWeight: '700', 
        marginBottom: '10px',
        color: darkMode ? '#fff' : '#333'
      }}>
        Datos de envío
      </h3>

      {/* Nombre completo */}
      <div>
        <label style={{ 
          display: 'block', 
          marginBottom: '8px', 
          fontSize: '14px', 
          fontWeight: '600',
          color: darkMode ? '#fff' : '#333'
        }}>
          <User size={16} style={{ display: 'inline', marginRight: '6px' }} />
          Nombre completo *
        </label>
        <input
          type="text"
          value={formData.customerName}
          onChange={(e) => handleChange('customerName', e.target.value)}
          onBlur={() => handleBlur('customerName')}
          placeholder="Ej: Juan Pérez García"
          style={{
            width: '100%',
            padding: '12px 15px',
            borderRadius: '8px',
            border: `2px solid ${errors.customerName && touched.customerName ? styles.errorColor : styles.borderColor}`,
            background: styles.inputBg,
            color: styles.inputText,
            fontSize: '15px',
            outline: 'none',
            transition: 'border-color 0.3s'
          }}
        />
        {errors.customerName && touched.customerName && (
          <span style={{ fontSize: '12px', color: styles.errorColor, marginTop: '4px', display: 'block' }}>
            {errors.customerName}
          </span>
        )}
      </div>

      {/* Email */}
      <div>
        <label style={{ 
          display: 'block', 
          marginBottom: '8px', 
          fontSize: '14px', 
          fontWeight: '600',
          color: darkMode ? '#fff' : '#333'
        }}>
          <Mail size={16} style={{ display: 'inline', marginRight: '6px' }} />
          Correo electrónico *
        </label>
        <input
          type="email"
          value={formData.customerEmail}
          onChange={(e) => handleChange('customerEmail', e.target.value)}
          onBlur={() => handleBlur('customerEmail')}
          placeholder="correo@ejemplo.com"
          style={{
            width: '100%',
            padding: '12px 15px',
            borderRadius: '8px',
            border: `2px solid ${errors.customerEmail && touched.customerEmail ? styles.errorColor : styles.borderColor}`,
            background: styles.inputBg,
            color: styles.inputText,
            fontSize: '15px',
            outline: 'none',
            transition: 'border-color 0.3s'
          }}
        />
        {errors.customerEmail && touched.customerEmail && (
          <span style={{ fontSize: '12px', color: styles.errorColor, marginTop: '4px', display: 'block' }}>
            {errors.customerEmail}
          </span>
        )}
      </div>

      {/* WhatsApp */}
      <div>
        <label style={{ 
          display: 'block', 
          marginBottom: '8px', 
          fontSize: '14px', 
          fontWeight: '600',
          color: darkMode ? '#fff' : '#333'
        }}>
          <Phone size={16} style={{ display: 'inline', marginRight: '6px' }} />
          WhatsApp *
        </label>
        <input
          type="tel"
          value={formData.customerPhone}
          onChange={(e) => {
            const cleaned = e.target.value.replace(/\D/g, '');
            if (cleaned.length <= 9) {
              handleChange('customerPhone', cleaned);
            }
          }}
          onBlur={() => handleBlur('customerPhone')}
          placeholder="987654321"
          style={{
            width: '100%',
            padding: '12px 15px',
            borderRadius: '8px',
            border: `2px solid ${errors.customerPhone && touched.customerPhone ? styles.errorColor : styles.borderColor}`,
            background: styles.inputBg,
            color: styles.inputText,
            fontSize: '15px',
            outline: 'none',
            transition: 'border-color 0.3s'
          }}
        />
        {errors.customerPhone && touched.customerPhone && (
          <span style={{ fontSize: '12px', color: styles.errorColor, marginTop: '4px', display: 'block' }}>
            {errors.customerPhone}
          </span>
        )}
        <span style={{ fontSize: '12px', color: darkMode ? '#aaa' : '#666', marginTop: '4px', display: 'block' }}>
          Te contactaremos por WhatsApp para confirmar tu pedido
        </span>
      </div>

      {/* Dirección */}
      <div>
        <label style={{ 
          display: 'block', 
          marginBottom: '8px', 
          fontSize: '14px', 
          fontWeight: '600',
          color: darkMode ? '#fff' : '#333'
        }}>
          <Home size={16} style={{ display: 'inline', marginRight: '6px' }} />
          Dirección completa *
        </label>
        <input
          type="text"
          value={formData.customerAddress}
          onChange={(e) => handleChange('customerAddress', e.target.value)}
          onBlur={() => handleBlur('customerAddress')}
          placeholder="Ej: Av. Javier Prado Este 4567, Dpto 302"
          style={{
            width: '100%',
            padding: '12px 15px',
            borderRadius: '8px',
            border: `2px solid ${errors.customerAddress && touched.customerAddress ? styles.errorColor : styles.borderColor}`,
            background: styles.inputBg,
            color: styles.inputText,
            fontSize: '15px',
            outline: 'none',
            transition: 'border-color 0.3s'
          }}
        />
        {errors.customerAddress && touched.customerAddress && (
          <span style={{ fontSize: '12px', color: styles.errorColor, marginTop: '4px', display: 'block' }}>
            {errors.customerAddress}
          </span>
        )}
      </div>

      {/* Distrito */}
      <div>
        <label style={{ 
          display: 'block', 
          marginBottom: '8px', 
          fontSize: '14px', 
          fontWeight: '600',
          color: darkMode ? '#fff' : '#333'
        }}>
          <MapPin size={16} style={{ display: 'inline', marginRight: '6px' }} />
          Distrito *
        </label>
        <select
          value={formData.customerDistrict}
          onChange={(e) => handleChange('customerDistrict', e.target.value)}
          onBlur={() => handleBlur('customerDistrict')}
          style={{
            width: '100%',
            padding: '12px 15px',
            borderRadius: '8px',
            border: `2px solid ${errors.customerDistrict && touched.customerDistrict ? styles.errorColor : styles.borderColor}`,
            background: styles.inputBg,
            color: styles.inputText,
            fontSize: '15px',
            outline: 'none',
            cursor: 'pointer'
          }}
        >
          <option value="">Selecciona tu distrito</option>
          {distritos.map((distrito) => (
            <option key={distrito} value={distrito}>
              {distrito}
            </option>
          ))}
        </select>
        {errors.customerDistrict && touched.customerDistrict && (
          <span style={{ fontSize: '12px', color: styles.errorColor, marginTop: '4px', display: 'block' }}>
            {errors.customerDistrict}
          </span>
        )}
      </div>

      {/* Ciudad (fijo Lima) */}
      <input type="hidden" value="Lima" />

      {/* Botón continuar */}
      <button
        type="submit"
        style={{
          width: '100%',
          padding: '14px',
          background: '#dc2626',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'all 0.3s',
          marginTop: '10px'
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.background = '#b91c1c';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.background = '#dc2626';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        Continuar al pago
      </button>
    </form>
  );
}