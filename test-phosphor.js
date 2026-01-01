// Test file to check Phosphor Icons zodiac availability
import {
  // Zodiac icons from Phosphor
  AquariusLogo,
  PiscesLogo,
  AriesLogo,
  TaurusLogo,
  GeminiLogo,
  CancerLogo,
  LeoLogo,
  VirgoLogo,
  LibraLogo,
  ScorpioLogo,
  SagittariusLogo,
  CapricornLogo,
  // Check if Ophiuchus exists
  // OphiuchusLogo, // This might not exist
} from "phosphor-react";

// Fallback for Ophiuchus if not available
import { GiOphiuchus } from "react-icons/gi";

console.log("Phosphor Icons - All zodiac signs available:", {
  AquariusLogo,
  PiscesLogo,
  AriesLogo,
  TaurusLogo,
  GeminiLogo,
  CancerLogo,
  LeoLogo,
  VirgoLogo,
  LibraLogo,
  ScorpioLogo,
  SagittariusLogo,
  CapricornLogo,
  Ophiuchus: GiOphiuchus, // fallback
});
