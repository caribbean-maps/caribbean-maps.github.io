import lume from "@lumeland/lume";
import simpleWiki from "@lumeland/theme-simple-wiki";

const site = lume({
  src: "src",
  location: new URL(process.env.SITE_URL || "http://localhost/"),
});

site.use(simpleWiki());

export default site;
