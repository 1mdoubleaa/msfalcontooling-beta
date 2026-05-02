"use client";

const partners = [
  { name: "AMICO Accessories Inc.",          file: "Amico.jpg"                        },
  { name: "Amino Corporation",               file: "Amino.jpg"                        },
  { name: "Anurex",                          file: "Anurex.jpg"                       },
  { name: "Ariel Tech",                      file: "Ariel Tech.png"                   },
  { name: "Array Canada",                    file: "array canada.jpg"                 },
  { name: "Axiom",                           file: "Axiom.jpg"                        },
  { name: "Caxtom Mark",                     file: "caxton mark.jpg"                  },
  { name: "Creative Form Plastics",          file: "Creative Form Plastics.png"       },
  { name: "Custom Plastics International",   file: "Custom Plastics International.jpg"},
  { name: "Die-Tech Tool & Design",          file: "DieTech-ToolDesign.jpg"           },
  { name: "Empire Blind",                    file: "Empire Blind.jpg"                 },
  { name: "Imagine Communication",           file: "imagine_communications.jpg"       },
  { name: "INOAC Exterior Systems",          file: "INOAC Exterior Systems.jpg"       },
  { name: "Ipex Technologies Inc.",          file: "ipex_technologies_inc.jpg"        },
  { name: "Kerr Industries Ltd.",            file: "Kerr industries Ltd.webp"         },
  { name: "Komtech USA Inc.",                file: "Komtech USA Inc.png"              },
  { name: "Lake Harbour Co. Ltd.",           file: "Lake Harbour.jpg"                 },
  { name: "Mair Industries",                 file: "mair industries.jpg"              },
  { name: "Medionics",                       file: "Medionics.png"                    },
  { name: "N&N Precision Tooling",           file: "NN Precision.jpg"                 },
  { name: "Namoji",                          file: "Namoji.jpg"                       },
  { name: "Nascote Industries Inc.",         file: "Magna Nascote.jpg"                },
  { name: "Nidec",                           file: "Nidec.jpg"                        },
  { name: "Plex Pack",                       file: "Plex Pack.jpg"                    },
  { name: "Polycon Industries",              file: "polycon.jpg"                      },
  { name: "Pulp Moulding Dies Inc.",         file: "Pulp Moulding DIes.jpg"           },
  { name: "Top Quality Plastics",            file: "Top-Quality-Plastics.webp"        },
  { name: "Water Analytics",                 file: "Water Analytics.webp"             },
];

export default function PartnerSlideshow() {
  // Duplicate the array for a seamless infinite loop
  const doubled = [...partners, ...partners];

  return (
    <div className="overflow-hidden" aria-label="Our partners">
      <div className="marquee-track gap-6" style={{ display: "flex" }}>
        {doubled.map((partner, i) => (
          <div
            key={i}
            title={partner.name}
            className="flex items-center justify-center bg-white rounded-lg p-3 shrink-0"
            style={{ width: 140, height: 80 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/partners/${partner.file}`}
              alt={partner.name}
              style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
