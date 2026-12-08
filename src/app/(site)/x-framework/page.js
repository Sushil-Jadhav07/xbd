import Link from "next/link";
import SiteScripts from "@/components/xbd/SiteScripts";

export const metadata = {
  "title": "The X-Framework: definitions | Exponential by Design",
  "description": "Definitions of the X-Framework and the ideas behind Exponential by Design: Convergence, Divergence, X-Factor, X-treme Reach, hyperconvergence, the four networks and X-OS.",
  "alternates": {
    "canonical": "https://www.xbd.co.in/x-framework"
  },
  "openGraph": {
    "type": "website",
    "siteName": "XBD · Exponential by Design",
    "title": "The X-Framework: definitions | Exponential by Design",
    "description": "Definitions of the X-Framework and the ideas behind Exponential by Design: Convergence, Divergence, X-Factor, X-treme Reach, hyperconvergence, the four networks and X-OS.",
    "url": "https://www.xbd.co.in/x-framework",
    "images": [
      "https://www.xbd.co.in/og/glossary.png"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "site": "@AnujByDesign"
  }
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"DefinedTermSet\", \"@id\": \"https://www.xbd.co.in/x-framework#set\", \"name\": \"The X-Framework: definitions\", \"url\": \"https://www.xbd.co.in/x-framework\", \"creator\": {\"@id\": \"https://www.xbd.co.in/about-anuj#person\"}, \"publisher\": {\"@id\": \"https://www.xbd.co.in/#org\"}, \"hasDefinedTerm\": [{\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#exponential-by-design\", \"name\": \"Exponential by Design\", \"description\": \"Exponential by Design is the proposition, set out by Anuj Pandey in the book of the same name, that in an AI-first world exponential growth is a design problem rather than a technology problem.\", \"url\": \"https://www.xbd.co.in/x-framework#exponential-by-design\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#x-framework\", \"name\": \"The X-Framework\", \"description\": \"The X-Framework is the strategic model behind Exponential by Design: it explains how organisations move from linear to exponential growth through three movements, Convergence, Divergence and X-Factor.\", \"url\": \"https://www.xbd.co.in/x-framework#x-framework\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#convergence\", \"name\": \"Convergence\", \"description\": \"Convergence is the coming together of technologies, data, intelligence, networks and human experiences that previously existed separately.\", \"url\": \"https://www.xbd.co.in/x-framework#convergence\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#divergence\", \"name\": \"Divergence\", \"description\": \"Divergence is what an organisation does with convergence: recombining what has come together into sharply differentiated products, experiences, business models and value propositions.\", \"url\": \"https://www.xbd.co.in/x-framework#divergence\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#x-factor\", \"name\": \"X-Factor\", \"description\": \"X-Factor is the exponential possibility that convergence and divergence create together: growth that a linear business model cannot easily replicate.\", \"url\": \"https://www.xbd.co.in/x-framework#x-factor\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#x-treme-reach\", \"name\": \"X-treme Reach\", \"description\": \"X-treme Reach is the ability to scale access, distribution and influence far beyond what headcount or spend would predict.\", \"url\": \"https://www.xbd.co.in/x-framework#x-treme-reach\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#x-tracting-emotional-influence\", \"name\": \"X-tracting Emotional Influence\", \"description\": \"X-tracting Emotional Influence is the ability to build trust, belonging and engagement at the moment of influence, at near-zero marginal cost.\", \"url\": \"https://www.xbd.co.in/x-framework#x-tracting-emotional-influence\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#x-tending-value\", \"name\": \"X-tending Value\", \"description\": \"X-tending Value is the ability to keep expanding the value an organisation creates by evolving its core at each tipping point.\", \"url\": \"https://www.xbd.co.in/x-framework#x-tending-value\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#x-pand-intelligence\", \"name\": \"X-pand Intelligence\", \"description\": \"X-pand Intelligence is the capability that scales the three outcomes: intelligence designed in as the organisation’s operating system rather than added on, so that what the organisation learns compounds across reach, influence and value.\", \"url\": \"https://www.xbd.co.in/x-framework#x-pand-intelligence\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#hyperconvergence\", \"name\": \"Hyperconvergence\", \"description\": \"Hyperconvergence is the increasing combination of capabilities that previously existed separately, such as technology, data, AI, connectivity, experience and ecosystem, so that advantage lies in what an organisation creates by combining them rather than in any single technology.\", \"url\": \"https://www.xbd.co.in/x-framework#hyperconvergence\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#networks-within-networks\", \"name\": \"Networks within networks\", \"description\": \"Networks within networks is the principle that exponential organisations operate through interconnected networks of customers, employees, partners, products, platforms, data, devices and intelligence, each strengthening the others.\", \"url\": \"https://www.xbd.co.in/x-framework#networks-within-networks\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#four-networks\", \"name\": \"The four networks\", \"description\": \"The four networks are the Connect, Emotional, Value and Intelligence networks: the architecture that turns a converged business into a compounding one.\", \"url\": \"https://www.xbd.co.in/x-framework#four-networks\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#x-os\", \"name\": \"X-OS (the Exponential Operating System)\", \"description\": \"X-OS (the Exponential Operating System) is a four-layer architecture for running an enterprise on continuous intelligence: an Intelligence layer, an Integration layer, an Experience layer and a Value Network layer.\", \"url\": \"https://www.xbd.co.in/x-framework#x-os\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#continuous-learning-loop\", \"name\": \"The continuous learning loop\", \"description\": \"The continuous learning loop is how an AI-first organisation behaves like a learning system: signals enter, the organisation learns, the system adapts, the experience changes, the customer responds and new signals emerge.\", \"url\": \"https://www.xbd.co.in/x-framework#continuous-learning-loop\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#hyperpersonalisation\", \"name\": \"Hyperpersonalisation\", \"description\": \"Hyperpersonalisation is the stage beyond personalisation in which an experience keeps learning from the individual customer and adapting to them.\", \"url\": \"https://www.xbd.co.in/x-framework#hyperpersonalisation\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#hyper-converged-consumer\", \"name\": \"The hyper-converged consumer\", \"description\": \"The hyper-converged consumer is a person living across three spheres at once: the Connect sphere, the Emotional sphere and the Economic sphere.\", \"url\": \"https://www.xbd.co.in/x-framework#hyper-converged-consumer\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#ivr-product-design-framework\", \"name\": \"The IVR Product Design Framework\", \"description\": \"The IVR Product Design Framework is the book’s three-layer design for an ever-evolving product: a Core Identifier at the centre, Value Creators around it and Revenue Generators at the outer layer.\", \"url\": \"https://www.xbd.co.in/x-framework#ivr-product-design-framework\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#three-dimensions-of-experience\", \"name\": \"The three dimensions of experience\", \"description\": \"The three dimensions of experience are immersive, moment-based and value-based experiences: the ways physical and digital fuse around the customer's moments.\", \"url\": \"https://www.xbd.co.in/x-framework#three-dimensions-of-experience\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}, {\"@type\": \"DefinedTerm\", \"@id\": \"https://www.xbd.co.in/x-framework#rewire-x\", \"name\": \"REWIRE X\", \"description\": \"REWIRE X is XBD's learning programme that turns Exponential by Design into capability: six modules for leaders and management students, and a three-layer programme for organisations.\", \"url\": \"https://www.xbd.co.in/x-framework#rewire-x\", \"inDefinedTermSet\": {\"@id\": \"https://www.xbd.co.in/x-framework#set\"}}]}, {\"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What is Exponential by Design?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Exponential by Design is the proposition, set out by Anuj Pandey in the book of the same name, that in an AI-first world exponential growth is a design problem rather than a technology problem.\"}}, {\"@type\": \"Question\", \"name\": \"What is the X-Framework?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The X-Framework is the strategic model behind Exponential by Design: it explains how organisations move from linear to exponential growth through three movements, Convergence, Divergence and X-Factor.\"}}, {\"@type\": \"Question\", \"name\": \"What is X-Factor?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"X-Factor is the exponential possibility that convergence and divergence create together: growth that a linear business model cannot easily replicate.\"}}, {\"@type\": \"Question\", \"name\": \"What is X-treme Reach?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"X-treme Reach is the ability to scale access, distribution and influence far beyond what headcount or spend would predict.\"}}, {\"@type\": \"Question\", \"name\": \"What is X-tracting Emotional Influence?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"X-tracting Emotional Influence is the ability to build trust, belonging and engagement at the moment of influence, at near-zero marginal cost.\"}}, {\"@type\": \"Question\", \"name\": \"What is X-tending Value?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"X-tending Value is the ability to keep expanding the value an organisation creates by evolving its core at each tipping point.\"}}, {\"@type\": \"Question\", \"name\": \"What is Hyperconvergence?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Hyperconvergence is the increasing combination of capabilities that previously existed separately, such as technology, data, AI, connectivity, experience and ecosystem, so that advantage lies in what an organisation creates by combining them rather than in any single technology.\"}}, {\"@type\": \"Question\", \"name\": \"What is the four networks?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The four networks are the Connect, Emotional, Value and Intelligence networks: the architecture that turns a converged business into a compounding one.\"}}, {\"@type\": \"Question\", \"name\": \"What is X-OS (the Exponential Operating System)?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"X-OS (the Exponential Operating System) is a four-layer architecture for running an enterprise on continuous intelligence: an Intelligence layer, an Integration layer, an Experience layer and a Value Network layer.\"}}]}, {\"@type\": \"Person\", \"@id\": \"https://www.xbd.co.in/about-anuj#person\", \"name\": \"Anuj Pandey\", \"jobTitle\": \"Founder and Managing Partner\", \"worksFor\": {\"@id\": \"https://www.xbd.co.in/#org\"}, \"url\": \"https://www.xbd.co.in/about-anuj\", \"image\": \"https://cdn.sanity.io/images/6bjtp9fw/production/8c5e463f64dfa221609b7cf4b0fc2b4d2d4b0150-1800x2100.webp?w=900&fm=webp\", \"sameAs\": [\"https://x.com/AnujByDesign\", \"https://www.youtube.com/@AnujXBD\"], \"knowsAbout\": [\"Exponential growth\", \"AI-first organisations\", \"Operating model design\", \"Hyperconvergence\", \"X-Framework\"]}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.xbd.co.in/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"The X-Framework\", \"item\": \"https://www.xbd.co.in/x-framework\"}]}, {\"@type\": \"Organization\", \"@id\": \"https://www.xbd.co.in/#org\", \"name\": \"XBD Consulting LLP\", \"alternateName\": \"XBD · Exponential by Design\", \"url\": \"https://www.xbd.co.in/\", \"email\": \"anuj@xbd.co.in\", \"sameAs\": [\"https://x.com/AnujByDesign\", \"https://www.linkedin.com/company/xponentialbydesign/\", \"https://www.youtube.com/@AnujXBD\", \"https://www.instagram.com/exponential_by_design/\", \"https://www.facebook.com/exponentialbydesign/\"], \"founder\": {\"@id\": \"https://www.xbd.co.in/about-anuj#person\"}}]}" }} />
      <main id="main">
      <section className="x-hero x-hero--page" data-wires="">
        <div className="wrap x-hero__grid">
          <div className="x-hero__stack">
            <p className="eyebrow">The X-Framework · Definitions</p>
            <h1 className="h1">The language of exponential growth.</h1>
            <p className="x-hero__sub">The ideas behind Exponential by Design, the X-Framework and REWIRE X. Each term is defined in one sentence, then explained, with where it is taught.</p>
          </div>
          <a className="vid x-framework-video" href="https://www.youtube.com/watch?v=TXpoo_112Oo" rel="noopener" data-yt="TXpoo_112Oo" data-yt-inline="" data-title="The X-Framework: How Convergence and Divergence Design Exponential Growth" aria-label="Play video: The X-Framework">
            <img src="https://i.ytimg.com/vi/TXpoo_112Oo/maxresdefault.jpg" alt="The X-Framework video cover" loading="eager" decoding="async" />
            <span className="vid__play" aria-hidden="true" />
          </a>
        </div>
      </section>
      <section className="band band--dark band--tight" aria-label="The X-Framework at a glance">
        <div className="wrap xfw">
          <figure className="xfw__fig" style={{ margin: "0" }}>
            <svg viewBox="0 0 1000 440" role="img" aria-labelledby="xfw-t xfw-d" data-xfw="">
              <title id="xfw-t">The X-Framework</title>
              <desc id="xfw-d">Convergence: the Connect, Emotional and Value networks, each a network of interconnected nodes and connected to one another, converge into a single junction, the X-Factor. Divergence: from the X-Factor, growth fans out into three outcomes, X-treme Reach, X-tracting Emotional Influence and X-tending Value. In the animation each cycle doubles the signal that reaches the outcomes, to show compounding growth.</desc>
              <defs>
                <radialGradient id="xf-glow">
                  <stop offset="0" stopColor="#F3DFB0" stopOpacity=".75" />
                  <stop offset=".45" stopColor="#C9A45C" stopOpacity=".22" />
                  <stop offset="1" stopColor="#C9A45C" stopOpacity="0" />
                </radialGradient>
              </defs>
              <text x="24" y="36" className="t-gold">CONVERGENCE</text>
              <text x="540" y="36" textAnchor="middle" className="t-gold">X-FACTOR</text>
              <text x="845" y="36" textAnchor="middle" className="t-gold">DIVERGENCE</text>
              <line className="xf-rule" x1="24" y1="50" x2="976" y2="50" />
              <line className="xf-cross" x1="336.0" y1="144.3" x2="318.0" y2="199.1" />
              <line className="xf-cross" x1="295.0" y1="151.1" x2="349.2" y2="221.0" />
              <line className="xf-cross" x1="364.0" y1="120.0" x2="357.8" y2="252.9" />
              <line className="xf-cross" x1="318.0" y1="263.1" x2="295.0" y2="318.9" />
              <line className="xf-cross" x1="278.2" y1="252.9" x2="336.0" y2="325.7" />
              <line className="xf-cross" x1="357.8" y1="252.9" x2="364.0" y2="350.0" />
              <line className="xf-link" x1="318" y1="120" x2="364.0" y2="120.0" />
              <line className="xf-link" x1="318" y1="120" x2="336.0" y2="144.3" />
              <line className="xf-link" x1="318" y1="120" x2="295.0" y2="151.1" />
              <line className="xf-link" x1="318" y1="120" x2="282.0" y2="120.0" />
              <line className="xf-link" x1="318" y1="120" x2="295.0" y2="88.9" />
              <line className="xf-link" x1="318" y1="120" x2="336.0" y2="95.7" />
              <line className="xf-link" x1="364.0" y1="120.0" x2="336.0" y2="144.3" />
              <line className="xf-link" x1="336.0" y1="144.3" x2="295.0" y2="151.1" />
              <line className="xf-link" x1="295.0" y1="151.1" x2="282.0" y2="120.0" />
              <line className="xf-link" x1="282.0" y1="120.0" x2="295.0" y2="88.9" />
              <line className="xf-link" x1="295.0" y1="88.9" x2="336.0" y2="95.7" />
              <line className="xf-link" x1="336.0" y1="95.7" x2="364.0" y2="120.0" />
              <line className="xf-link" x1="364.0" y1="120.0" x2="282.0" y2="120.0" />
              <line className="xf-link" x1="336.0" y1="144.3" x2="295.0" y2="88.9" />
              <circle className="xf-n xf-hub" cx="318" cy="120" r="4.5" />
              <circle className="xf-n" cx="364.0" cy="120.0" r="3" />
              <circle className="xf-n" cx="336.0" cy="144.3" r="3" />
              <circle className="xf-n" cx="295.0" cy="151.1" r="3" />
              <circle className="xf-n" cx="282.0" cy="120.0" r="3" />
              <circle className="xf-n" cx="295.0" cy="88.9" r="3" />
              <circle className="xf-n" cx="336.0" cy="95.7" r="3" />
              <text x="24" y="117" className="t-net">CONNECT NETWORK</text>
              <text x="24" y="135" className="t-sub">Connectivity · relationships</text>
              <path className="xf-in" d="M366 120 C 448 120, 430 235, 508 235" />
              <line className="xf-link" x1="318" y1="235" x2="357.8" y2="252.9" />
              <line className="xf-link" x1="318" y1="235" x2="318.0" y2="263.1" />
              <line className="xf-link" x1="318" y1="235" x2="278.2" y2="252.9" />
              <line className="xf-link" x1="318" y1="235" x2="286.8" y2="221.0" />
              <line className="xf-link" x1="318" y1="235" x2="318.0" y2="199.1" />
              <line className="xf-link" x1="318" y1="235" x2="349.2" y2="221.0" />
              <line className="xf-link" x1="357.8" y1="252.9" x2="318.0" y2="263.1" />
              <line className="xf-link" x1="318.0" y1="263.1" x2="278.2" y2="252.9" />
              <line className="xf-link" x1="278.2" y1="252.9" x2="286.8" y2="221.0" />
              <line className="xf-link" x1="286.8" y1="221.0" x2="318.0" y2="199.1" />
              <line className="xf-link" x1="318.0" y1="199.1" x2="349.2" y2="221.0" />
              <line className="xf-link" x1="349.2" y1="221.0" x2="357.8" y2="252.9" />
              <line className="xf-link" x1="357.8" y1="252.9" x2="286.8" y2="221.0" />
              <line className="xf-link" x1="318.0" y1="263.1" x2="318.0" y2="199.1" />
              <circle className="xf-n xf-hub" cx="318" cy="235" r="4.5" />
              <circle className="xf-n" cx="357.8" cy="252.9" r="3" />
              <circle className="xf-n" cx="318.0" cy="263.1" r="3" />
              <circle className="xf-n" cx="278.2" cy="252.9" r="3" />
              <circle className="xf-n" cx="286.8" cy="221.0" r="3" />
              <circle className="xf-n" cx="318.0" cy="199.1" r="3" />
              <circle className="xf-n" cx="349.2" cy="221.0" r="3" />
              <text x="24" y="232" className="t-net">EMOTIONAL NETWORK</text>
              <text x="24" y="250" className="t-sub">Trust · belonging · influence</text>
              <path className="xf-in" d="M366 235 C 448 235, 430 235, 508 235" />
              <line className="xf-link" x1="318" y1="350" x2="364.0" y2="350.0" />
              <line className="xf-link" x1="318" y1="350" x2="336.0" y2="374.3" />
              <line className="xf-link" x1="318" y1="350" x2="295.0" y2="381.1" />
              <line className="xf-link" x1="318" y1="350" x2="282.0" y2="350.0" />
              <line className="xf-link" x1="318" y1="350" x2="295.0" y2="318.9" />
              <line className="xf-link" x1="318" y1="350" x2="336.0" y2="325.7" />
              <line className="xf-link" x1="364.0" y1="350.0" x2="336.0" y2="374.3" />
              <line className="xf-link" x1="336.0" y1="374.3" x2="295.0" y2="381.1" />
              <line className="xf-link" x1="295.0" y1="381.1" x2="282.0" y2="350.0" />
              <line className="xf-link" x1="282.0" y1="350.0" x2="295.0" y2="318.9" />
              <line className="xf-link" x1="295.0" y1="318.9" x2="336.0" y2="325.7" />
              <line className="xf-link" x1="336.0" y1="325.7" x2="364.0" y2="350.0" />
              <line className="xf-link" x1="364.0" y1="350.0" x2="282.0" y2="350.0" />
              <line className="xf-link" x1="336.0" y1="374.3" x2="295.0" y2="318.9" />
              <circle className="xf-n xf-hub" cx="318" cy="350" r="4.5" />
              <circle className="xf-n" cx="364.0" cy="350.0" r="3" />
              <circle className="xf-n" cx="336.0" cy="374.3" r="3" />
              <circle className="xf-n" cx="295.0" cy="381.1" r="3" />
              <circle className="xf-n" cx="282.0" cy="350.0" r="3" />
              <circle className="xf-n" cx="295.0" cy="318.9" r="3" />
              <circle className="xf-n" cx="336.0" cy="325.7" r="3" />
              <text x="24" y="347" className="t-net">VALUE NETWORK</text>
              <text x="24" y="365" className="t-sub">Creation · exchange of value</text>
              <path className="xf-in" d="M366 350 C 448 350, 430 235, 508 235" />
              <path className="xf-out" d="M572 235 C 640 235, 650 120, 700 120" />
              <rect className="xf-box" x="700" y="86" width="280" height="68" />
              <rect className="xf-bar" x="700" y="150" width="0" height="4" />
              <text x="716" y="120" className="t-big">X-treme Reach</text>
              <text x="716" y="140">MODULE 3 · REWIRE X</text>
              <path className="xf-out" d="M572 235 C 640 235, 650 235, 700 235" />
              <rect className="xf-box" x="700" y="201" width="280" height="68" />
              <rect className="xf-bar" x="700" y="265" width="0" height="4" />
              <text x="716" y="235" className="t-big">X-tracting Emotional Influence</text>
              <text x="716" y="255">MODULE 4 · REWIRE X</text>
              <path className="xf-out" d="M572 235 C 640 235, 650 350, 700 350" />
              <rect className="xf-box" x="700" y="316" width="280" height="68" />
              <rect className="xf-bar" x="700" y="380" width="0" height="4" />
              <text x="716" y="350" className="t-big">X-tending Value</text>
              <text x="716" y="370">MODULE 5 · REWIRE X</text>
              <circle className="xf-glow" cx="540" cy="235" r="70" fill="url(#xf-glow)" />
              <circle className="xf-ring" cx="540" cy="235" r="30" />
              <circle className="xf-node" cx="540" cy="235" r="12" />
              <text x="540" y="299" textAnchor="middle" className="xf-mult" aria-hidden="true" />
              <g className="xf-pulses" aria-hidden="true" />
            </svg>
          </figure>
          <p className="note">Convergence → Divergence → X-Factor. The framework is original intellectual property of Anuj Pandey and XBD Consulting, first set out in <em>Exponential by Design</em>.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap gloss">
          <nav className="gloss__idx" aria-label="Terms">
            <div>
              <p>The foundation</p>
              <ul>
                <li><a href="#exponential-by-design">Exponential by Design</a></li>
                <li><a href="#x-framework">The X-Framework</a></li>
                <li><a href="#convergence">Convergence</a></li>
                <li><a href="#divergence">Divergence</a></li>
                <li><a href="#x-factor">X-Factor</a></li>
              </ul>
            </div>
            <div>
              <p>The three outcomes</p>
              <ul>
                <li><a href="#x-treme-reach">X-treme Reach</a></li>
                <li><a href="#x-tracting-emotional-influence">X-tracting Emotional Influence</a></li>
                <li><a href="#x-tending-value">X-tending Value</a></li>
                <li><a href="#x-pand-intelligence">X-pand Intelligence</a></li>
              </ul>
            </div>
            <div>
              <p>The architecture</p>
              <ul>
                <li><a href="#hyperconvergence">Hyperconvergence</a></li>
                <li><a href="#networks-within-networks">Networks within networks</a></li>
                <li><a href="#four-networks">The four networks</a></li>
                <li><a href="#x-os">X-OS (the Exponential Operating System)</a></li>
                <li><a href="#continuous-learning-loop">The continuous learning loop</a></li>
                <li><a href="#hyperpersonalisation">Hyperpersonalisation</a></li>
              </ul>
            </div>
            <div>
              <p>Design frameworks</p>
              <ul>
                <li><a href="#hyper-converged-consumer">The hyper-converged consumer</a></li>
                <li><a href="#ivr-product-design-framework">The IVR Product Design Framework</a></li>
                <li><a href="#three-dimensions-of-experience">The three dimensions of experience</a></li>
                <li><a href="#rewire-x">REWIRE X</a></li>
              </ul>
            </div>
          </nav>
          <div className="gloss__groups">
            <section className="ggroup" aria-labelledby="g-the-foundation">
              <h2 id="g-the-foundation">The foundation</h2>
              <article className="term" id="exponential-by-design">
                <h3>Exponential by Design</h3>
                <p className="def"><dfn>Exponential by Design</dfn> is the proposition, set out by Anuj Pandey in the book of the same name, that in an AI-first world exponential growth is a design problem rather than a technology problem.</p>
                <p className="more">Organisations that compound do not adopt technology faster. They design growth into how they reach customers, how they shape decisions and how value extends over time, and they operate through interconnected networks rather than isolated functions.</p>
                <p className="where">Where it is taught: <Link href="/book/">Exponential by Design, the book</Link> · <Link href="/learning-hub/the-exponential-shift/">REWIRE X Module 1</Link></p>
              </article>
              <article className="term" id="x-framework">
                <h3>The X-Framework</h3>
                <p className="def">The <dfn>X-Framework</dfn> is the strategic model behind Exponential by Design: it explains how organisations move from linear to exponential growth through three movements, Convergence, Divergence and X-Factor.</p>
                <p className="more">Its three outcomes are X-treme Reach, X-tracting Emotional Influence and X-tending Value. It is treated as one coherent model, not a collection of concepts.</p>
                <ul className="parts">
                  <li><b>Convergence</b>Capabilities come together</li>
                  <li><b>Divergence</b>They are recombined into what others cannot match</li>
                  <li><b>X-Factor</b>Growth a linear model cannot replicate</li>
                </ul>
                <p className="where">Where it is taught: <Link href="/book/">Exponential by Design, the book</Link> · <Link href="/learning-hub/the-exponential-shift/">REWIRE X Module 1</Link> · <Link href="/organisations/">REWIRE X for Organisations</Link></p>
              </article>
              <article className="term" id="convergence">
                <h3>Convergence</h3>
                <p className="def"><dfn>Convergence</dfn> is the coming together of technologies, data, intelligence, networks and human experiences that previously existed separately.</p>
                <p className="more">It is the first movement of the X-Framework. On its own, convergence creates possibility, not advantage.</p>
                <p className="where">Where it is taught: <Link href="/learning-hub/the-exponential-shift/">REWIRE X Module 1</Link> · <Link href="/learning-hub/hyper-convergence/">REWIRE X Module 2</Link></p>
              </article>
              <article className="term" id="divergence">
                <h3>Divergence</h3>
                <p className="def"><dfn>Divergence</dfn> is what an organisation does with convergence: recombining what has come together into sharply differentiated products, experiences, business models and value propositions.</p>
                <p className="more">Two companies can converge the same technologies. Divergence is where their designs, and their outcomes, separate.</p>
                <p className="where">Where it is taught: <Link href="/learning-hub/the-exponential-shift/">REWIRE X Module 1</Link> · <Link href="/learning-hub/hyper-convergence/">REWIRE X Module 2</Link></p>
              </article>
              <article className="term" id="x-factor">
                <h3>X-Factor</h3>
                <p className="def"><dfn>X-Factor</dfn> is the exponential possibility that convergence and divergence create together: growth that a linear business model cannot easily replicate.</p>
                <p className="more">In the X-Framework the X-Factor is built from three outcomes: X-treme Reach, X-tracting Emotional Influence and X-tending Value.</p>
                <p className="where">Where it is taught: <Link href="/learning-hub/the-exponential-shift/">REWIRE X Module 1</Link> · <Link href="/learning-hub/hyper-convergence/">REWIRE X Module 2</Link> · <Link href="/learning-hub/">REWIRE X Modules 3–6</Link></p>
              </article>
            </section>
            <section className="ggroup" aria-labelledby="g-the-three-outcomes">
              <h2 id="g-the-three-outcomes">The three outcomes</h2>
              <article className="term" id="x-treme-reach">
                <h3>X-treme Reach</h3>
                <p className="def"><dfn>X-treme Reach</dfn> is the ability to scale access, distribution and influence far beyond what headcount or spend would predict.</p>
                <p className="more">It replaces reach bought with spend by reach at the point where a customer's need first appears. Cognitive products, offers that meet the customer at that moment, are its engine.</p>
                <p className="where">Where it is taught: <Link href="/learning-hub/the-exponential-shift/">REWIRE X Module 1</Link> · <Link href="/learning-hub/">REWIRE X Modules 3–6</Link></p>
              </article>
              <article className="term" id="x-tracting-emotional-influence">
                <h3>X-tracting Emotional Influence</h3>
                <p className="def"><dfn>X-tracting Emotional Influence</dfn> is the ability to build trust, belonging and engagement at the moment of influence, at near-zero marginal cost.</p>
                <p className="more">It replaces influence through campaigns. Emotion is the multiplier, and the organisation is designed to act in emotional moments at scale.</p>
                <p className="where">Where it is taught: <Link href="/learning-hub/the-exponential-shift/">REWIRE X Module 1</Link> · <Link href="/learning-hub/">REWIRE X Modules 3–6</Link></p>
              </article>
              <article className="term" id="x-tending-value">
                <h3>X-tending Value</h3>
                <p className="def"><dfn>X-tending Value</dfn> is the ability to keep expanding the value an organisation creates by evolving its core at each tipping point.</p>
                <p className="more">It replaces defending a single core business. Companies that extend value pivot from strength to strength as each tipping point arrives.</p>
                <p className="where">Where it is taught: <Link href="/learning-hub/the-exponential-shift/">REWIRE X Module 1</Link> · <Link href="/learning-hub/">REWIRE X Modules 3–6</Link></p>
              </article>
              <article className="term" id="x-pand-intelligence">
                <h3>X-pand Intelligence</h3>
                <p className="def"><dfn>X-pand Intelligence</dfn> is the capability that scales the three outcomes: intelligence designed in as the organisation’s operating system rather than added on, so that what the organisation learns compounds across reach, influence and value.</p>
                <p className="more">It is the subject of Part III of the book, Scaling, and of REWIRE X Module 6. Its architecture is the intelligence network and its result is the cognitive enterprise.</p>
                <p className="where">Where it is taught: <Link href="/book/">Exponential by Design, the book</Link> · <Link href="/learning-hub/">REWIRE X Modules 3–6</Link></p>
              </article>
            </section>
            <section className="ggroup" aria-labelledby="g-the-architecture">
              <h2 id="g-the-architecture">The architecture</h2>
              <article className="term" id="hyperconvergence">
                <h3>Hyperconvergence</h3>
                <p className="def"><dfn>Hyperconvergence</dfn> is the increasing combination of capabilities that previously existed separately, such as technology, data, AI, connectivity, experience and ecosystem, so that advantage lies in what an organisation creates by combining them rather than in any single technology.</p>
                <p className="more">Being connected defined the last era. Hyperconvergence asks whether the organisation is wired for intelligence: whether consumer, product and experience act as one system.</p>
                <p className="where">Where it is taught: <Link href="/learning-hub/hyper-convergence/">REWIRE X Module 2</Link> · <Link href="/book/">Exponential by Design, the book</Link></p>
              </article>
              <article className="term" id="networks-within-networks">
                <h3>Networks within networks</h3>
                <p className="def"><dfn>Networks within networks</dfn> is the principle that exponential organisations operate through interconnected networks of customers, employees, partners, products, platforms, data, devices and intelligence, each strengthening the others.</p>
                <p className="more">Value compounds when these networks reinforce one another, which is why growth in such organisations is not proportional to resources.</p>
                <p className="where">Where it is taught: <Link href="/learning-hub/the-exponential-shift/">REWIRE X Module 1</Link> · <Link href="/learning-hub/hyper-convergence/">REWIRE X Module 2</Link></p>
              </article>
              <article className="term" id="four-networks">
                <h3>The four networks</h3>
                <p className="def">The <dfn>four networks</dfn> are the Connect, Emotional, Value and Intelligence networks: the architecture that turns a converged business into a compounding one.</p>
                <p className="more">Every exponential organisation builds all four, and the relationship with each customer compounds when they work together.</p>
                <ul className="parts">
                  <li><b>Connect network</b>Connectivity and relationships</li>
                  <li><b>Emotional network</b>Trust, identity, belonging, influence</li>
                  <li><b>Value network</b>Creation, exchange and amplification of value</li>
                  <li><b>Intelligence network</b>Data, learning, prediction and inference</li>
                </ul>
                <p className="where">Where it is taught: <Link href="/learning-hub/hyper-convergence/">REWIRE X Module 2</Link></p>
              </article>
              <article className="term" id="x-os">
                <h3>X-OS (the Exponential Operating System)</h3>
                <p className="def"><dfn>X-OS (the Exponential Operating System)</dfn> is a four-layer architecture for running an enterprise on continuous intelligence: an Intelligence layer, an Integration layer, an Experience layer and a Value Network layer.</p>
                <p className="more">When the four layers converge they form a compounding flywheel. X-OS is how the X-Framework is built into the operating model.</p>
                <ul className="parts">
                  <li><b>Intelligence layer</b>Learning and decision systems</li>
                  <li><b>Integration layer</b>Connecting data, systems and agents</li>
                  <li><b>Experience layer</b>How customers and employees meet the enterprise</li>
                  <li><b>Value Network layer</b>Partners and ecosystems that extend value</li>
                </ul>
                <p className="where">Where it is taught: <Link href="/insights/exponential-operating-system/">The X-OS article</Link> · <Link href="/organisations/">REWIRE X for Organisations</Link></p>
              </article>
              <article className="term" id="continuous-learning-loop">
                <h3>The continuous learning loop</h3>
                <p className="def">The <dfn>continuous learning loop</dfn> is how an AI-first organisation behaves like a learning system: signals enter, the organisation learns, the system adapts, the experience changes, the customer responds and new signals emerge.</p>
                <p className="more">Each turn of the loop reduces uncertainty, which is why intelligence compounds where a one-time automation gain levels off.</p>
                <p className="where">Where it is taught: <Link href="/insights/compounding-intelligence/">The compounding intelligence article</Link> · <Link href="/learning-hub/the-exponential-shift/">REWIRE X Module 1</Link></p>
              </article>
              <article className="term" id="hyperpersonalisation">
                <h3>Hyperpersonalisation</h3>
                <p className="def"><dfn>Hyperpersonalisation</dfn> is the stage beyond personalisation in which an experience keeps learning from the individual customer and adapting to them.</p>
                <p className="more">The progression runs from mass, to segmented, to personalised, to hyperpersonalised. The opportunity is not knowing the customer once, but learning from them continuously.</p>
                <p className="where">Where it is taught: <Link href="/learning-hub/hyper-convergence/">REWIRE X Module 2</Link></p>
              </article>
            </section>
            <section className="ggroup" aria-labelledby="g-design-frameworks">
              <h2 id="g-design-frameworks">Design frameworks</h2>
              <article className="term" id="hyper-converged-consumer">
                <h3>The hyper-converged consumer</h3>
                <p className="def">The <dfn>hyper-converged consumer</dfn> is a person living across three spheres at once: the Connect sphere, the Emotional sphere and the Economic sphere.</p>
                <p className="more">It replaces the segment you target with campaigns. A segment cannot hold someone who moves across devices, platforms and moments at the same time.</p>
                <ul className="parts">
                  <li><b>Connect sphere</b>Devices, platforms and networks</li>
                  <li><b>Emotional sphere</b>Trust, identity and belonging</li>
                  <li><b>Economic sphere</b>How value, payment and exchange flow</li>
                </ul>
                <p className="where">Where it is taught: <Link href="/learning-hub/hyper-convergence/">REWIRE X Module 2</Link></p>
              </article>
              <article className="term" id="ivr-product-design-framework">
                <h3>The IVR Product Design Framework</h3>
                <p className="def">The <dfn>IVR Product Design Framework</dfn> is the book’s three-layer design for an ever-evolving product: a Core Identifier at the centre, Value Creators around it and Revenue Generators at the outer layer.</p>
                <p className="more">It replaces the idea of a product that is finished at the point of sale. In REWIRE X Module 2 the middle and outer layers are taught as Value Activity Creators and Revenue Generators.</p>
                <ul className="parts">
                  <li><b>Core Identifier</b>What makes the product recognisably itself</li>
                  <li><b>Value Creators</b>Activities that keep creating value after purchase</li>
                  <li><b>Revenue Generators</b>Where the converged product earns</li>
                </ul>
                <p className="where">Where it is taught: <Link href="/book/">Exponential by Design, the book</Link> · <Link href="/learning-hub/hyper-convergence/">REWIRE X Module 2</Link></p>
              </article>
              <article className="term" id="three-dimensions-of-experience">
                <h3>The three dimensions of experience</h3>
                <p className="def">The <dfn>three dimensions of experience</dfn> are immersive, moment-based and value-based experiences: the ways physical and digital fuse around the customer's moments.</p>
                <p className="more">They replace the journey designed channel by channel.</p>
                <ul className="parts">
                  <li><b>Immersive</b>When digital enters physical reality</li>
                  <li><b>Moment-based</b>The instant economy, measured in seconds</li>
                  <li><b>Value-based</b>The deepest level of loyalty</li>
                </ul>
                <p className="where">Where it is taught: <Link href="/learning-hub/hyper-convergence/">REWIRE X Module 2</Link></p>
              </article>
              <article className="term" id="rewire-x">
                <h3>REWIRE X</h3>
                <p className="def"><dfn>REWIRE X</dfn> is XBD's learning programme that turns Exponential by Design into capability: six modules for leaders and management students, and a three-layer programme for organisations.</p>
                <p className="more">Each module rewires one assumption a business runs on: growth, the market, reach, influence, value and intelligence.</p>
                <p className="where">Where it is taught: <Link href="/learning-hub/the-exponential-shift/">REWIRE X Module 1</Link> · <Link href="/organisations/">REWIRE X for Organisations</Link></p>
              </article>
            </section>
            <p className="cite-line">To cite: Pandey, A. <em>Exponential by Design</em>. XBD Consulting. Definitions at https://www.xbd.co.in/x-framework, retrieved 2026-10-18.</p>
          </div>
        </div>
      </section>
      <section className="band band--dark" id="start">
        <div className="wrap close">
          <div className="close__copy">
            <p className="eyebrow">Learn it properly</p>
            <h2 className="h2">Definitions name the ideas. REWIRE X builds the capability.</h2>
            <div className="actions"><Link className="btn btn--gold" href="/courses/the-exponential-shift/#content" data-track="glossary-free-lessons">▶ Watch the free lessons</Link><Link className="btn btn--line" href="/book/">Read the book</Link></div>
          </div>
          <form className="lead x-lead" data-source="glossary" data-module="m1" data-detail="" noValidate>
            <label className="lead-label" htmlFor="lead-glossary">Send me the free lessons</label>
            <div className="lead-row">
              <input id="lead-glossary" type="email" name="email" autoComplete="email" placeholder="you@company.com" required />
              <button type="submit">Send them</button>
            </div>
            <p className="lead-note">One email with what you asked for, then occasional REWIRE X updates. Unsubscribe any time.</p>
          </form>
        </div>
      </section>
    </main>
      <SiteScripts page="glossary" />
    </>
  );
}
