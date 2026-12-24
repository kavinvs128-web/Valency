const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const passport = require('./config/passport');
const authRoutes = require('./routes/auth.routes');
const googleAuthRoutes = require('./routes/auth');
const attemptsRoutes = require('./routes/attempts.routes');
const aiRoutes = require('./routes/ai.routes');
const { allowedOrigins } = require('./config/urls');


function createApp() {

  const app = express();

  // Behind a host's proxy (Render sets RENDER), take the visitor's address from the proxy.
  // Without this every student looks like one visitor and they all share one request limit.
  const proxies = Number(process.env.TRUST_PROXY || (process.env.RENDER ? 1 : 0));
  if (proxies > 0) app.set('trust proxy', proxies);


  // Security
  app.use(
    helmet({
      crossOriginResourcePolicy:false
    })
  );


  // FIXED CORS
  app.use(
  cors({
    origin: allowedOrigins(),
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
  })
);

  // JSON
  app.use(
    express.json()
  );



  // logger
  app.use(
    morgan('dev')
  );




  app.use(
    rateLimit({
      windowMs:15*60*1000,
      // A whole class can share one school network, so this is generous.
      // Wrong passwords have their own stricter limit in routes/auth.routes.js.
      limit:Number(process.env.RATE_LIMIT_PER_15_MIN) || 1000,
      standardHeaders:true,
      legacyHeaders:false
    })
  );

  // passport (stateless — JWT only, no server-side sessions)
  app.use(passport.initialize());



  // routes
  app.use(
    "/api/auth",
    authRoutes
  );

  app.use("/api/v1/auth", googleAuthRoutes);

  app.use("/api/attempts", attemptsRoutes);

  app.use("/api/ai", aiRoutes);



  // test route
  app.get("/",(req,res)=>{

    res.json({
      message:"Backend is running"
    });

  });



  app.get("/health",(req,res)=>{

    res.json({
      ok:true
    });

  });




  // 404
  app.use((req,res)=>{

    res.status(404).json({
      message:"Not found"
    });

  });



  // errors
  app.use(
    (err,req,res,next)=>{

      console.error(err);

      res.status(500).json({

        message:
        err.message || "Server error"

      });

    }
  );



  return app;

}


module.exports={
createApp
};