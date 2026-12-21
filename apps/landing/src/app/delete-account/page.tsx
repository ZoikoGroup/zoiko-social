import type { Metadata } from "next";
import HeroSection from "./components/HeroSection";
import RequestSection from "./components/RequestSection";
import BeforeYouDelete from "./components/BeforeYouDelete";
import DataTypes from "./components/DataTypes";
import RequestPath from "./components/RequestPath";
import DeleteInApp from "./components/DeleteInApp";
import GetHelp from "./components/GetHelp";
import CantAccessCta from "./components/CantAccessCta";
import DeletionFaq from "./components/DeletionFaq";

export const metadata: Metadata = {
  title: "Delete Your Account | Zoiko Social",
  description:
    "Request permanent deletion of your Zoiko Social account and associated personal data from any browser. No app needed.",
};

export default function DeleteAccountPage() {
  return (
    <div className="overflow-x-hidden bg-white font-jakarta">
      <HeroSection />
      <RequestSection />
      <BeforeYouDelete />
      <DataTypes />
      <RequestPath />
      <DeleteInApp />
      <GetHelp />
      <CantAccessCta />
      <DeletionFaq />
    </div>
  );
}
