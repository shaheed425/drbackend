import rateLimit from 'express-rate-limit';

// Strict limiter for admin login to prevent brute force attacks
export const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // 10 attempts per IP
  message: {
    success: false,
    message: 'Too many login attempts from this IP. Please try again after 15 minutes.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Limiter for public consultation enquiry submissions to avoid spam
export const enquiryRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20, // 20 enquiries per IP per hour
  message: {
    success: false,
    message: 'Too many consultation enquiries sent from this IP. Please try again later or call the clinic directly.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// General API rate limiter
export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500, // 500 requests per 15 min
  standardHeaders: true,
  legacyHeaders: false,
});

