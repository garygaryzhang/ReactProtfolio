import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Particle from "../Particle";
import Resumecontent from "./ResumeContent";
import pdf from "../../Assets/Resume.pdf";
import { AiOutlineDownload } from "react-icons/ai";

function Resume() {
  return (
    <Container fluid className="resume-section">
      <Particle />
      <Container>
        <Row style={{ justifyContent: "center", position: "relative" }}>
          <Button variant="primary" href={pdf} target="_blank" rel="noreferrer">
            <AiOutlineDownload />
            &nbsp;Download CV
          </Button>
        </Row>
        <Row className="resume">
          <Col md={6} className="resume-left">
            <h3 className="resume-title">Experience</h3>
            <Resumecontent
              companyInfo="AllianceBernstein (AB) - Nashville, TN, USA"
              title="Assistant Vice President, Programmer Analyst (Tech Lead) · Promoted in 2025"
              date="November 2021 - Present"
              content={[
                "Lead the team behind MAP, the portfolio construction and fee platform for AB's $165B private wealth business. Guide architecture decisions, assess release readiness for the five-person team, and review all MAP pull requests.",
                "Coached developers on WPF, asynchronous programming, concurrency control, and SQL; resolved concurrency issues across WPF screens by tracing and correcting message flow.",
                "Served as AB's lead in the 2025 AB/Equitable innovation program (H-Labs IV). Both proposals, an AI-powered knowledge base and an agentic workflow for system integration, advanced to the Innovation Jam and final presentation.",
                "Ported legacy MAP to AB's WPF desktop platform. Building the web version of MAP 2.0 with Svelte 5 / SvelteKit 2 and an ASP.NET Core backend on .NET 10 using Dapper.",
                "Engineered the core portfolio allocation logic for MAP 2.0, translating AB's investment models into recommendations tailored to each client's goals and risk tolerance. Partnered with quantitative researchers on the Core Allocation Platform (CAP) and Capital Market Engine (CME).",
                "Owned investment product data for MAP's fee calculations (ETF expense ratios, monthly TER updates, Morningstar data). Designed SQL Server stored procedures, functions, tables, and views, and led the firmwide rollout of performance-based fees (PBF2).",
                "Deployed an MCP server on Azure Kubernetes Service (AKS) so an internal AI agent, Cursor, and Claude Code can access account details, retrieve portfolio allocations, and estimate fees.",
                "Prototyped an agentic AI workflow on AB's internal AI platform (ABAI) that turns emailed client details and CAP model requirements into a proposed portfolio allocation.",
                "Built end-to-end UI tests that Cursor agents run autonomously, plus reusable Cursor skills for product setup, fee updates, and validation, cutting engineering cycle time by 20%+ on measured tasks.",
                "Replaced Microsoft LUIS with LLM-based intent recognition for the Sanford client-service chatbot, preserving existing business logic.",
              ]}
            />
            <Resumecontent
              companyInfo="EFC Systems, Inc. - Brentwood, TN, USA"
              title="Full Stack Developer"
              date="August 2017 - November 2021"
              content={[
                "Developed MerchantAg, a desktop ERP application for agricultural retailers, and MerchantSRV, a Windows service, using .NET Framework 4.8, WPF, XAML, and Infragistics controls.",
                "Built MagMobile for Android, iOS, and Windows with Xamarin and ASP.NET Web API, and MagExpress for UWP using Entity Framework Core.",
                "Built internal and public REST APIs in ASP.NET Core to integrate agricultural ERP systems, documented with Swagger and OpenAPI 3.0.",
                "Built SQL Server repositories, stored procedures, and indexes for ERP transactions; implemented business rules in C# with LINQ and SQL.",
                "Wrote unit tests with MSTest; used Azure DevOps and Git for CI and releases, Redgate ReadyRoll and DbUp for database deployments, and TestFlight for mobile builds.",
              ]}
            />
          </Col>
          <Col md={6} className="resume-right">
            <h3 className="resume-title">Earlier Experience</h3>
            <Resumecontent
              companyInfo="Marlabs Inc. - Piscataway, NJ, USA"
              title="Full Stack .NET Developer"
              date="December 2016 - August 2017"
              content={[
                "Built loan detail screens for borrowers using ASP.NET, React, HTML5, CSS3, and Bootstrap.",
              ]}
            />
            <Resumecontent
              companyInfo="Dealfar LLC - Haslett, MI, USA"
              title=".NET Developer"
              date="May 2016 - December 2016"
              content={[
                "Implemented role-based access for an insurance portal using ASP.NET MVC and SQL Server.",
              ]}
            />

            <h3 className="resume-title">Education</h3>
            <Resumecontent
              companyInfo="New Jersey Institute of Technology - Newark, NJ, USA"
              date="September 2014 - May 2016"
              content={["Master of Science in Computer Science, GPA 3.80/4.00"]}
            />
            <Resumecontent
              companyInfo="Southwest University - Chongqing, China"
              date="September 2010 - June 2014"
              content={["Bachelor of Engineering in Electronic Science and Technology"]}
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Resume;
