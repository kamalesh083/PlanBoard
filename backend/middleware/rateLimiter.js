import rateLimit from "express-rate-limit";

// Rate limiter middleware
const rateLimiter = rateLimit({
  windowMs: 10 * 1000, // 10 seconds
  max: 10, // limit each IP to 5 requests per windowMs
  message: { message: "Too many requests, please try again later." },
  standardHeaders: true, // return rate limit info in headers
  legacyHeaders: false, // disable the X-RateLimit-* headers
});

export default rateLimiter;
