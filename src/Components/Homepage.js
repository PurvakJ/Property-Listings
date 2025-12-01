import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


const Homepage = ({ user, properties, onLoginClick }) => {
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Get latest 10 properties for featured section
  useEffect(() => {
    const latestProperties = [...properties]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 12);
    setFeaturedProperties(latestProperties);
  }, [properties]);

  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 768);

React.useEffect(() => {
  const handleResize = () => setIsMobile(window.innerWidth <= 768);
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []);


  const handlePropertyClick = (property) => {
    if (!user) {
      onLoginClick();
    } else {
      navigate(`/property/${property.id}`);
    }
  };

  const navigateToCategory = (category) => {
    navigate(`/category/${category.toLowerCase().replace(' ', '-')}`);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Inline Styles
  const styles = {
    // Main container
    homepageContainer: {
      fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      lineHeight: 1.6,
      color: '#1E293B',
      backgroundColor: '#F8FAFC',
      minHeight: '100vh'
    },
    
    stickyHeader: {
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      background: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.05)',
      borderBottom: '1px solid #E2E8F0'
    },
    
    navBar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: isMobile ? '1rem 1.2rem' : '1.1rem 2rem',
      maxWidth: '1300px',
      margin: '0 auto',
      position: 'relative'
    },
    
    logoContainer: {
      display: 'flex',
      alignItems: 'center',
      fontSize: isMobile ? '1.4rem' : '1.6rem',
      fontWeight: '800',
      color: '#1E40AF',
      textDecoration: 'none',
      letterSpacing: '0.5px'
    },
    
    logoIcon: {
      fontSize: isMobile ? '1.8rem' : '2.1rem',
      marginRight: '0.6rem'
    },
    
    // ✅ AUTO RESPONSIVE LINK CONTAINER
    navLinksContainer: {
      display: isMobile ? (isMobileMenuOpen ? 'flex' : 'none') : 'flex',
      alignItems: 'center',
      gap: isMobile ? '1.6rem' : '2rem',
    
      position: isMobile ? 'absolute' : 'relative',
      flexDirection: isMobile ? 'column' : 'row',
    
      top: isMobile ? '100%' : 'auto',
      left: 0,
      right: 0,
    
      background: isMobile
        ? 'linear-gradient(180deg, #FFFFFF 0%, #EFF6FF 100%)'
        : 'transparent',
    
      padding: isMobile ? '2rem 1.5rem' : 0,
      boxShadow: isMobile ? '0 20px 35px rgba(37,99,235,0.15)' : 'none',
    
      borderTop: isMobile ? '1px solid #DBEAFE' : 'none',
      borderRadius: isMobile ? '0 0 20px 20px' : 0
    },
    
    welcomeText: {
      color: '#334155',
      fontWeight: '600',
      fontSize: '0.9rem',
      backgroundColor: '#EFF6FF',
      padding: '0.4rem 0.9rem',
      borderRadius: '999px'
    },
    
    // Hover needs JS (below I show)
    navLink: {
      color: '#1E3A8A',
      textDecoration: 'none',
      fontWeight: '600',
      padding: isMobile ? '0.6rem 1rem' : '0.6rem 1.1rem',
      borderRadius: '12px',
      fontSize: '0.95rem',
      transition: 'all 0.3s ease'
    },
    
    mobileMenuButton: {
      display: isMobile ? 'flex' : 'none',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '32px',
      height: '24px',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '0.4rem',
      borderRadius: '10px'
    },
    
    mobileMenuLine: {
      width: '100%',
      height: '3px',
      backgroundColor: '#1D4ED8',
      borderRadius: '10px',
      transition: 'all 0.4s ease'
    },
    
    // Hero Section
    heroSection: {
      background: `
      linear-gradient(rgba(0,0,40,0.7), rgba(0,0,40,0.7)),
      url("https://images.unsplash.com/photo-1568605114967-8130f3a36994") 
      center/cover no-repeat
    `
    ,
      color: 'white',
      padding: '8rem 2rem 6rem',
      position: 'relative',
      overflow: 'hidden',
      textAlign: 'center'
    },
    heroOverlay: {
      maxWidth: '1200px',
      margin: '0 auto',
      textAlign: 'center'
    },
    heroTitle: {
      fontSize: '3.5rem',
      fontWeight: '800',
      marginBottom: '1.5rem',
      background: 'linear-gradient(45deg, #FFFFFF, #E6FFFA)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      lineHeight: 1.2,
      '@media (max-width: 768px)': {
        fontSize: '2.5rem'
      }
    },
    heroSubtitle: {
      fontSize: '1.3rem',
      marginBottom: '3rem',
      opacity: 0.9,
      maxWidth: '700px',
      marginLeft: 'auto',
      marginRight: 'auto',
      lineHeight: 1.8,
      fontWeight: '400',
      '@media (max-width: 768px)': {
        fontSize: '1.1rem'
      }
    },
    primaryButton: {
      background: 'linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)',
      color: 'white',
      border: 'none',
      padding: '1.2rem 3rem',
      fontSize: '1.1rem',
      fontWeight: '700',
      borderRadius: '50px',
      cursor: 'pointer',
      transition: 'all 0.4s ease',
      boxShadow: '0 8px 25px rgba(255, 107, 53, 0.3)',
      marginBottom: '4rem',
      ':hover': {
        transform: 'translateY(-3px)',
        boxShadow: '0 12px 35px rgba(255, 107, 53, 0.4)',
        background: 'linear-gradient(135deg, #E55A2B 0%, #E57A1E 100%)'
      }
    },
    heroStats: {
      display: 'flex',
      justifyContent: 'center',
      gap: '6rem',
      marginTop: '4rem',
      flexWrap: 'wrap',
      '@media (max-width: 768px)': {
        gap: '3rem'
      }
    },
    statItem: {
      textAlign: 'center'
    },
    statNumber: {
      fontSize: '3rem',
      fontWeight: '800',
      marginBottom: '0.5rem',
      background: 'linear-gradient(45deg, #FFFFFF, #E6FFFA)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      '@media (max-width: 768px)': {
        fontSize: '2.2rem'
      }
    },
    statLabel: {
      fontSize: '1.1rem',
      opacity: 0.9,
      fontWeight: '500',
      '@media (max-width: 768px)': {
        fontSize: '0.9rem'
      }
    },

    // Property Types Section
    sectionContainer: {
      padding: 'clamp(3rem, 8vw, 6rem) 1.5rem',
      textAlign: 'center',
      background: 'linear-gradient(180deg, #F7FAFF 0%, #FFFFFF 100%)'
    },
    
    container: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    
    sectionHeader: {
      textAlign: 'center',
      marginBottom: 'clamp(2.5rem, 6vw, 4rem)'
    },
    
    sectionTitle: {
      fontSize: 'clamp(2rem, 5vw, 2.8rem)',  // responsive text
      fontWeight: '800',
      marginBottom: '1.5rem',
      background: 'linear-gradient(135deg, #1E3A8A, #2563EB)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      letterSpacing: '-0.5px'
    },
    
    sectionSubtitle: {
      fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
      color: '#475569',
      maxWidth: '600px',
      margin: '0 auto',
      lineHeight: 1.7
    },
    
    /* ✅ Instead of grid + media query we use flex wrap */
    
    typesGrid: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '2rem',
      marginTop: '3rem'
    },
    
    // Each card automatically adjusts
    typeCard: {
      borderRadius: '22px',
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'all 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 15px 35px rgba(0,0,0,0.08)',
      textAlign: 'center',
      padding: '0.5rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '280px',
    
      /* ✅ THE RESPONSIVE MAGIC */
      flex: '1 1 280px',
      maxWidth: '380px',
    
      position: 'relative',
      backdropFilter: 'blur(5px)'
    },
    
    // hover (handle this with onMouseEnter/onMouseLeave if needed)
    typeCardHover: {
      transform: 'translateY(-12px) scale(1.02)',
      boxShadow: '0 30px 65px rgba(37, 99, 235, 0.25)'
    },
    
    // Gradient cards (unchanged)
    rentCard: {
      background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)'
    },
    
    saleCard: {
      background: 'linear-gradient(135deg, #0F172A 0%, #1E40AF 100%)'
    },
    
    specialCard: {
      background: 'linear-gradient(135deg, #0284C7 0%, #38BDF8 100%)'
    },
    
    typeIcon: {
      fontSize: 'clamp(3rem, 6vw, 4rem)',
      marginBottom: '1.5rem',
      opacity: 0.95,
      filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.25))'
    },
    
    typeName: {
      fontSize: 'clamp(1.4rem, 3vw, 1.8rem)',
      fontWeight: '700',
      color: 'white',
      margin: 0,
      textShadow: '0 3px 12px rgba(0, 0, 0, 0.3)'
    },
    
    typeDescription: {
      color: 'rgba(255, 255, 255, 0.95)',
      marginTop: '1rem',
      fontSize: 'clamp(0.95rem, 2.5vw, 1.05rem)',
      lineHeight: 1.6,
      padding: '0 10px'
    },
    
    // Featured Properties Section
    featuredSection: {
      backgroundColor: '#F7FAFC',
      textAlign: 'center'
    },
    
    // Responsive grid
    featuredPropertiesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '2.5rem',
      paddingLeft: '50px',
      paddingRight: '50px'
    },

    featuredPropertyCard: {
      backgroundColor: 'white',
      borderRadius: '25px',
      overflow: 'hidden',
      boxShadow: '0 15px 35px rgba(0, 0, 0, 0.08)',
      cursor: 'pointer',
      transition: 'all 0.4s ease',
      textAlign: 'left'
    },
    
    featuredImageContainer: {
      position: 'relative',
      height: 'clamp(220px, 25vw, 280px)',
      overflow: 'hidden'
    },
    
    featuredImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.4s ease'
    },
    
    propertyBadge: {
      position: 'absolute',
      top: '1.5rem',
      right: '1.5rem',
      backgroundColor: '#2C5530',
      color: 'white',
      padding: '0.5rem 1.1rem',
      borderRadius: '25px',
      fontSize: '0.75rem',
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    
    featuredContent: {
      padding: 'clamp(1.5rem, 2vw, 2rem)'
    },
    
    propertyHeader: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      marginBottom: '1rem',
    },
    
    featuredTitle: {
      fontSize: 'clamp(1.2rem, 2vw, 1.4rem)',
      fontWeight: '700',
      color: '#2D3748',
      margin: 0,
      lineHeight: 1.3
    },
    
    featuredPrice: {
      fontSize: 'clamp(1.4rem, 2.5vw, 1.6rem)',
      fontWeight: '800',
      color: '#E53E3E',
      whiteSpace: 'nowrap'
    },
    
    featuredLocation: {
      display: 'flex',
      alignItems: 'center',
      color: '#718096',
      marginBottom: '1rem',
      fontSize: 'clamp(0.85rem, 1.8vw, 0.95rem)',
      fontWeight: '500'
    },
    
    locationIcon: {
      marginRight: '0.5rem',
      fontSize: '1.1rem'
    },
    
    featuredTags: {
      display: 'flex',
      justifyContent: 'flex-start',
      gap: '0.5rem',
      flexWrap: 'wrap',
      marginBottom: '1.5rem'
    },
    
    tag: {
      padding: '0.4rem 0.9rem',
      borderRadius: '20px',
      fontSize: '0.75rem',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.3px'
    },
    
    typeTag: {
      backgroundColor: '#EBF8FF',
      color: '#3182CE'
    },
    
    statusTag: {
      backgroundColor: '#F0FFF4',
      color: '#38A169'
    },
    
    featuredDescription: {
      color: '#718096',
      fontSize: 'clamp(0.85rem, 1.8vw, 0.95rem)',
      lineHeight: 1.6,
      marginBottom: '1.8rem',
      display: '-webkit-box',
      WebkitLineClamp: 3,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    },
    
    featuredPropertiesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '1rem',
      
      // For large screens: 3 columns
      '@media (min-width: 1200px)': {
        gridTemplateColumns: 'repeat(3, 1fr)',
        paddingLeft: '50px',
        paddingRight: '50px',
      },
      
      // For medium screens: 2 columns
      '@media (min-width: 768px) and (max-width: 1199px)': {
        gridTemplateColumns: 'repeat(2, 1fr)',
        paddingLeft: '50px',
        paddingRight: '50px',
      },
      
      // For small screens: 1 column
      '@media (max-width: 767px)': {
        gridTemplateColumns: '1fr',
        paddingLeft: '0px',
        paddingRight: '0px',
        gap: '0rem'
      }
    },
    
    metaItem: {
      flex: '1 1 120px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center'
    },
    
    metaLabel: {
      fontSize: '0.75rem',
      color: '#A0AEC0',
      marginBottom: '0.3rem',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    
    metaValue: {
      fontWeight: '700',
      color: '#2D3748',
      fontSize: '0.9rem'
    },
    
    outlineButton: {
      backgroundColor: 'transparent',
      color: '#2C5530',
      border: '2px solid #2C5530',
      padding: '0.9rem 1.8rem',
      borderRadius: '25px',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      width: '100%',
      fontSize: 'clamp(0.95rem, 2vw, 1rem)'
    },
    
    // Empty State
    emptyState: {
      textAlign: 'center',
      padding: '4rem 1.5rem',
      color: '#718096',
      backgroundColor: 'white',
      borderRadius: '25px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
      margin: '2rem auto',
      maxWidth: '500px'
    },
    
    emptyIcon: {
      fontSize: 'clamp(4rem, 8vw, 5rem)',
      marginBottom: '1.5rem',
      opacity: 0.5
    },
    

    // About Section
    container:{
      display:'grid',
    },
    aboutSection: {
      backgroundColor: '#ffffff',
      textAlign: 'center',
      display: 'grid',
    },
    aboutContent: {
      maxWidth: '1000px',
      margin: '0 auto',
      display: 'grid',
    },
    aboutText: {
      textAlign: 'center'
    },
    aboutIntro: {
      fontSize: '1.3rem',
      color: '#718096',
      marginBottom: '4rem',
      lineHeight: 1.8,
      maxWidth: '800px',
      marginLeft: 'auto',
      marginRight: 'auto',
      fontWeight: '400'
    },
    aboutFeatures: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '2.5rem',
      marginBottom: '4rem',
      maxWidth: '600px',
      marginLeft: 'auto',
      marginRight: 'auto'
    },
    featureItem: {
      textAlign: 'center',
      padding: '2.5rem 2rem',
      backgroundColor: '#F7FAFC',
      borderRadius: '25px',
      transition: 'all 0.3s ease',
      ':hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)'
      }
    },
    featureIcon: {
      fontSize: '4rem',
      marginBottom: '1.5rem'
    },
    featureTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#2C5530',
      marginBottom: '1rem'
    },
    featureDescription: {
      color: '#718096',
      lineHeight: 1.7,
      fontSize: '1rem'
    },
    aboutCta: {
      backgroundColor: '#F0F7FF',
      padding: '4rem 3rem',
      borderRadius: '30px',
      textAlign: 'center',
      marginTop: '3rem',
      border: '2px dashed #C6F6D5'
    },
    aboutCtaTitle: {
      fontSize: '2rem',
      fontWeight: '700',
      color: '#2C5530',
      marginBottom: '1rem'
    },
    aboutCtaText: {
      fontSize: '1.1rem',
      color: '#4A5568',
      marginBottom: '2.5rem',
      lineHeight: 1.7
    },
    // Continuous Vertical Layout - No breaks, no separators
continuousVerticalFeatures: {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  marginBottom: '4rem',
  maxWidth: '800px',
  marginLeft: 'auto',
  marginRight: 'auto',
},

continuousFeature: {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '1.5rem',
  padding: '1.5rem 2rem',
  transition: 'all 0.3s ease',
  borderRadius: '12px',
  ':hover': {
    backgroundColor: '#F7FAFC',
    transform: 'translateX(5px)'
  },
  '@media (max-width: 768px)': {
    flexDirection: 'column',
    textAlign: 'center',
    gap: '1rem',
    padding: '1.5rem'
  }
},

continuousIcon: {
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '50px',
  height: '50px',
  backgroundColor: '#1E3A8A',
  color: 'white',
  borderRadius: '50%',
  fontSize: '1.3rem',
  fontWeight: 'bold',
  '@media (max-width: 768px)': {
    width: '45px',
    height: '45px',
    fontSize: '1.2rem',
    margin: '0 auto'
  }
},

continuousText: {
  flex: 1,
  textAlign: 'left',
  '@media (max-width: 768px)': {
    textAlign: 'center'
  }
},

continuousTitle: {
  fontSize: '1.2rem',
  fontWeight: '600',
  color: '#1E3A8A',
  margin: '0 0 0.5rem 0',
  lineHeight: '1.4'
},

continuousDesc: {
  color: '#718096',
  lineHeight: '1.6',
  fontSize: '1rem',
  margin: '0',
  maxWidth: '100%'
},

    // Footer
footer: {
  background: 'linear-gradient(135deg, #172554 0%, #1E3A8A 45%, #2563EB 100%)',
  color: 'white',
  padding: '5rem 2rem 2rem',
  textAlign: 'center'
},

footerContent: {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '3rem',
  maxWidth: '1200px',
  margin: '0 auto',
},

footerSection: {
  flex: '1 1 250px',   // ← responsive magic
  minWidth: '250px',
  marginBottom: '2rem',
  textAlign: 'left'
},

footerLogo: {
  display: 'flex',
  alignItems: 'center',
  fontSize: '1.5rem',
  fontWeight: '700',
  marginBottom: '1.5rem'
},

footerDescription: {
  opacity: 0.85,
  lineHeight: 1.7,
  fontSize: '0.95rem'
},

footerSectionTitle: {
  fontSize: '1.3rem',
  fontWeight: '700',
  marginBottom: '1.5rem',
  color: 'white'
},

footerList: {
  listStyle: 'none',
  padding: 0,
  margin: 0
},

footerListItem: {
  marginBottom: '0.8rem'
},

footerLink: {
  color: 'rgba(255, 255, 255, 0.85)',
  textDecoration: 'none',
  transition: 'all 0.3s ease',
  fontSize: '0.95rem'
},

contactInfo: {
  opacity: 0.85,
  lineHeight: 1.8,
  fontSize: '0.95rem'
},

footerBottom: {
  textAlign: 'center',
  marginTop: '4rem',
  paddingTop: '2rem',
  borderTop: '1px solid rgba(255, 255, 255, 0.15)',
  opacity: 0.75,
  fontSize: '0.9rem'
}

  };

  // Helper function to merge styles with media queries
  const getStyle = (styleObj) => {
    return Object.keys(styleObj).reduce((acc, key) => {
      if (key.startsWith('@media')) {
        return acc;
      }
      return { ...acc, [key]: styleObj[key] };
    }, {});
  };

  return (
    <div style={styles.homepageContainer}>
      {/* Sticky Header */}
      <header style={styles.stickyHeader}>
        <nav style={styles.navBar}>
          <div style={styles.logoContainer}>
            <span style={styles.logoIcon}>🏠</span>
            RealEstatePro
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            style={getStyle(styles.mobileMenuButton)}
            onClick={toggleMobileMenu}
          >
            <span style={styles.mobileMenuLine}></span>
            <span style={styles.mobileMenuLine}></span>
            <span style={styles.mobileMenuLine}></span>
          </button>

          <div style={getStyle(styles.navLinksContainer)}>
            {user ? (
              <>
                <span style={styles.welcomeText}>Welcome, {user.name}</span>
                <a href="/dashboard" style={styles.navLink}>Dashboard</a>
                <a href="/add-property" style={styles.navLink}>Add Property</a>
              </>
            ) : (
              <a href="/auth" style={styles.navLink}>Login/Signup</a>
            )}
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={styles.heroSection}>
        <div style={styles.heroOverlay}>
          <div style={styles.container}>
            <div style={styles.heroContent}>
              <h1 style={getStyle(styles.heroTitle)}>Find Your Dream Property</h1>
              <p style={getStyle(styles.heroSubtitle)}>
                Discover the perfect place to live, invest, or grow your business with our premium property listings
              </p>
              {!user && (
                <button 
                  style={getStyle(styles.primaryButton)} 
                  onClick={onLoginClick}
                >
                  Get Started Today
                </button>
              )}
              <div style={styles.heroStats}>
                <div style={styles.statItem}>
                  <div style={getStyle(styles.statNumber)}>{properties.length}+</div>
                  <div style={getStyle(styles.statLabel)}>Properties Listed</div>
                </div>
                <div style={styles.statItem}>
                  <div style={getStyle(styles.statNumber)}>{new Set(properties.map(p => p.userId)).size}+</div>
                  <div style={getStyle(styles.statLabel)}>Trusted Partners</div>
                </div>
                <div style={styles.statItem}>
                  <div style={getStyle(styles.statNumber)}>24/7</div>
                  <div style={getStyle(styles.statLabel)}>Customer Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Types Section */}
      <section style={styles.sectionContainer}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={getStyle(styles.sectionTitle)}>Explore Properties</h2>
            <p style={getStyle(styles.sectionSubtitle)}>
              Find rental properties, properties for sale, and special projects
            </p>
          </div>
          <div style={styles.typesGrid}>
            {/* Rent Properties */}
            <div 
              style={{...getStyle(styles.typeCard), ...getStyle(styles.rentCard)}}
              onClick={() => navigateToCategory('Rent')}
            >
              <div style={styles.typeIcon}>🏢</div>
              <h3 style={getStyle(styles.typeName)}>Rental Properties</h3>
              <p style={{
  ...styles.typeDescription,
  background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.2) 100%)',
  border: 'none',
  borderRadius: '10px',
  padding: '12px 18px',
  marginTop: '15px',
  cursor: 'pointer',
  fontWeight: '500',
  transition: 'all 0.3s ease',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  ':hover': {
    background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.3) 100%)',
    transform: 'translateY(-2px)',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
  }
}}>
                Find your perfect rental home with our extensive collection of apartments and houses
              </p>
            </div>

            {/* Sale Properties */}
            <div 
              style={{...getStyle(styles.typeCard), ...getStyle(styles.saleCard)}}
              onClick={() => navigateToCategory('Sale')}
            >
              <div style={styles.typeIcon}>🏠</div>
              <h3 style={getStyle(styles.typeName)}>Properties for Sale</h3>
              <p style={{
  ...styles.typeDescription,
  background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.2) 100%)',
  border: 'none',
  borderRadius: '10px',
  padding: '12px 18px',
  marginTop: '15px',
  cursor: 'pointer',
  fontWeight: '500',
  transition: 'all 0.3s ease',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  ':hover': {
    background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.3) 100%)',
    transform: 'translateY(-2px)',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
  }
}}>
                Discover dream homes and investment properties available for purchase
              </p>
            </div>

            {/* Special Properties */}
            <div 
              style={{...getStyle(styles.typeCard), ...getStyle(styles.specialCard)}}
              onClick={() => navigateToCategory('New Launch')}
            >
              <div style={styles.typeIcon}>🚀</div>
              <h3 style={getStyle(styles.typeName)}>New Launch Projects</h3>
              <p style={{
  ...styles.typeDescription,
  background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.2) 100%)',
  border: 'none',
  borderRadius: '10px',
  padding: '12px 18px',
  marginTop: '15px',
  cursor: 'pointer',
  fontWeight: '500',
  transition: 'all 0.3s ease',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  ':hover': {
    background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.3) 100%)',
    transform: 'translateY(-2px)',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
  }
}}>
                Be the first to explore exciting new development projects and pre-construction opportunities
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Properties Section */}
      <section style={{...getStyle(styles.sectionContainer), ...getStyle(styles.featuredSection)}}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={getStyle(styles.sectionTitle)}>Latest Properties</h2>
            <p style={getStyle(styles.sectionSubtitle)}>Recently added premium listings</p>
          </div>
          <div style={getStyle(styles.featuredPropertiesGrid)}>
            {featuredProperties.map(property => (
              <div 
                key={property.id} 
                style={getStyle(styles.featuredPropertyCard)}
                onClick={() => handlePropertyClick(property)}
              >
                <div style={styles.featuredImageContainer}>
                  <img 
                    src={property.images || '/default-property.jpg'} 
                    alt={property.title}
                    style={styles.featuredImage}
                    onError={(e) => {
                      e.target.src = '/default-property.jpg';
                    }}
                  />
                  <div style={styles.propertyBadge}>{property.category}</div>
                </div>
                <div style={styles.featuredContent}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                    <div>
                      <div style={styles.propertyHeader}>
                        <h3 style={styles.featuredTitle}>{property.title}</h3>
                        <div style={styles.featuredPrice}>₹{Number(property.price).toLocaleString()}</div>
                      </div>
                      <p style={styles.featuredLocation}>
                        <span style={styles.locationIcon}>📍</span> 
                        {property.location}
                      </p>
                    </div>
                    <div style={styles.featuredTags}>
                      <span style={{...styles.tag, ...styles.typeTag}}>{property.type}</span>
                      <span style={{...styles.tag, ...styles.statusTag}}>{property.status || 'Available'}</span>
                    </div>
                  </div>
 
                  <div style={styles.propertyMeta}>
                    <div style={styles.metaItem}>
                      <span style={styles.metaLabel}>Posted by</span>
                      <span style={styles.metaValue}>{property.userName}</span>
                    </div>
                    <div style={styles.metaItem}>
                      <span style={styles.metaLabel}>Date</span>
                      <span style={styles.metaValue}>{new Date(property.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <button style={getStyle(styles.outlineButton)}>
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
          {featuredProperties.length === 0 && (
            <div style={getStyle(styles.emptyState)}>
              <div style={styles.emptyIcon}>🏠</div>
              <h3>No Properties Available</h3>
              <p>Be the first to list a property!</p>
            </div>
          )}
        </div>
      </section>

      {/* About Company Section */}
      <section style={{...getStyle(styles.sectionContainer), ...getStyle(styles.aboutSection)}}>
  <div style={styles.container}>
    <div style={styles.aboutContent}>
      <div style={styles.aboutText}>
        <h2 style={getStyle(styles.sectionTitle)}>Why Choose RealEstatePro?</h2>
        <p style={getStyle(styles.aboutIntro)}>
          We are committed to making property buying, selling, and renting simple, 
          transparent, and trustworthy for everyone.
        </p>
        
        {/* True Single Continuous Vertical Column */}
        <div style={styles.continuousVerticalFeatures}>
          {/* Feature 1 */}
          <div style={styles.continuousFeature}>
            <div style={styles.continuousIcon}>🏆</div>
            <div style={styles.continuousText}>
              <h3 style={styles.continuousTitle}>Trusted Platform</h3>
              <p style={styles.continuousDesc}>Join thousands of satisfied users who have found their dream properties through our verified listings.</p>
            </div>
          </div>
          
          {/* Feature 2 */}
          <div style={styles.continuousFeature}>
            <div style={styles.continuousIcon}>🚀</div>
            <div style={styles.continuousText}>
              <h3 style={styles.continuousTitle}>Easy Listing</h3>
              <p style={styles.continuousDesc}>List your property in minutes with our simple and intuitive property submission process.</p>
            </div>
          </div>
          
          {/* Feature 3 */}
          <div style={styles.continuousFeature}>
            <div style={styles.continuousIcon}>🔒</div>
            <div style={styles.continuousText}>
              <h3 style={styles.continuousTitle}>Secure Transactions</h3>
              <p style={styles.continuousDesc}>We ensure safe and secure interactions between property owners and potential buyers/renters.</p>
            </div>
          </div>
          
          {/* Feature 4 */}
          <div style={styles.continuousFeature}>
            <div style={styles.continuousIcon}>📱</div>
            <div style={styles.continuousText}>
              <h3 style={styles.continuousTitle}>User-Friendly</h3>
              <p style={styles.continuousDesc}>Our platform is designed to be easy to use for both property seekers and property owners.</p>
            </div>
          </div>
        </div>
        
        <div style={getStyle(styles.aboutCta)}>
          <h3 style={styles.aboutCtaTitle}>Ready to List Your Property?</h3>
          <p style={styles.aboutCtaText}>
            Join our growing community of property owners and reach thousands of potential buyers and renters.
          </p>
          {user ? (
            <button 
              style={getStyle(styles.primaryButton)}
              onClick={() => navigate('/add-property')}
            >
              List Your Property Now
            </button>
          ) : (
            <button 
              style={getStyle(styles.primaryButton)}
              onClick={onLoginClick}
            >
              Sign Up to Get Started
            </button>
          )}
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.container}>
          <div style={getStyle(styles.footerContent)}>
            <div style={styles.footerSection}>
              <div style={styles.footerLogo}>
                <span style={styles.logoIcon}>🏠</span>
                RealEstatePro
              </div>
              <p style={styles.footerDescription}>
                Your trusted partner in finding and listing premium properties. 
                Connecting buyers, sellers, and renters across the nation.
              </p>
            </div>
            <div style={styles.footerSection}>
              <h4 style={styles.footerSectionTitle}>Quick Links</h4>
              <ul style={styles.footerList}>
                <li style={styles.footerListItem}><a href="/" style={styles.footerLink}>Home</a></li>
                <li style={styles.footerListItem}><a href="/dashboard" style={styles.footerLink}>Dashboard</a></li>
                <li style={styles.footerListItem}><a href="/add-property" style={styles.footerLink}>Add Property</a></li>
                <li style={styles.footerListItem}><a href="/auth" style={styles.footerLink}>Login/Signup</a></li>
              </ul>
            </div>
            <div style={styles.footerSection}>
              <h4 style={styles.footerSectionTitle}>Property Types</h4>
              <ul style={styles.footerList}>
                <li style={styles.footerListItem}>
                  <a 
                    href="#" 
                    style={styles.footerLink}
                    onClick={(e) => { e.preventDefault(); navigateToCategory('Rent'); }}
                  >
                    Properties for Rent
                  </a>
                </li>
                <li style={styles.footerListItem}>
                  <a 
                    href="#" 
                    style={styles.footerLink}
                    onClick={(e) => { e.preventDefault(); navigateToCategory('Sale'); }}
                  >
                    Properties for Sale
                  </a>
                </li>
                <li style={styles.footerListItem}>
                  <a 
                    href="#" 
                    style={styles.footerLink}
                    onClick={(e) => { e.preventDefault(); navigateToCategory('New Launch'); }}
                  >
                    New Launch Projects
                  </a>
                </li>
              </ul>
            </div>
            <div style={styles.footerSection}>
              <h4 style={styles.footerSectionTitle}>Contact Info</h4>
              <div style={styles.contactInfo}>
                <p>📧 info@realestatepro.com</p>
                <p>📞 +1 (555) 123-4567</p>
                <p>📍 123 Property Street, Real Estate City</p>
              </div>
            </div>
          </div>
          <div style={styles.footerBottom}>
            <p>&copy; 2024 RealEstatePro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;