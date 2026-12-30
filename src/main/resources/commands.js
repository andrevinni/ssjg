import { Slash } from "lucide-react";

Cypress.Commands.add("loginSSJG", () => {
  cy.session("sessao-ssjg-", () => {
    cy.visit("http://localhost:5173");
    cy.contains("Autenticar").click();

    cy.origin("https://sso.score.ctim.mb:9000", () => {
      cy.get('select[name="cdTipoId"]').select("3");
      cy.wait(500);
      cy.get('input[name="nmId"]').type(Cypress.env("VITE_APP_TEST_CPF"));
      cy.wait(500);
      cy.get('input[name="password"]').type(
        Cypress.env("VITE_APP_TEST_PASSWORD"),
      );
      cy.get('[name="login"]').click();
    });

    cy.url().should("include", "/home");
  });
});

Cypress.Commands.add("loginSSJGComCPF", (idIdentificador = 3) => {
  cy.fixture("login").then((data) => {
    const usuario = data.login.find(
      (u) => u.id_identificador === idIdentificador,
    );

    //criar chave da sessão
    const chaveSessao = `sessao-${idIdentificador}-${usuario.tipo_identificador}-${usuario.identificador}`;

    cy.session(chaveSessao, () => {
      cy.visit("http://10.5.112.199");
      cy.contains("Autenticar").click();

      cy.fixture("login").then((data) => {
        const usuario = data.login.find(
          (u) => u.id_identificador === idIdentificador,
        );

        cy.origin(
          "https://sso.score.ctim.mb:9000",
          { args: { usuario } },
          ({ usuario }) => {
            cy.get('select[name="cdTipoId"]').select(
              String(usuario.id_identificador),
            );
            cy.wait(500);
            cy.get('input[name="nmId"]').type(usuario.identificador);
            cy.wait(500);
            cy.get('input[name="password"]').type(usuario.senha);
            cy.get('[name="login"]').click();
          },
        );

        cy.url().should("include", "/home");
      });
    });
  });
});

Cypress.Commands.add("loginSSJGComNIP", (idIdentificador = 1) => {
  cy.session("sessao-ssjg", () => {
    cy.visit("http://localhost:5173");
    cy.contains("Autenticar").click();

    cy.fixture("login").then((data) => {
      const usuario = data.login.find(
        (u) => u.id_identificador === idIdentificador,
      );

      cy.origin(
        "https://sso.score.ctim.mb:9000",
        { args: { usuario } },
        ({ usuario }) => {
          cy.get('select[name="cdTipoId"]').select(
            String(usuario.id_identificador),
          );
          cy.wait(500);
          cy.get('input[name="nmId"]').type(usuario.identificador);
          cy.wait(500);
          cy.get('input[name="password"]').type(usuario.senha);
          cy.get('[name="login"]').click();
        },
      );
    });
  });

  cy.url().should("include", "/home");
});

Cypress.Commands.add("interrogarElemento", (coordsGeograficas) => {
  cy.window().then((win) => {
    const map = win.__olMap;
    if (!map)
      throw new Error("Mapa não inicializado (window.__olMap não encontrado)");

    const [lon, lat] = coordsGeograficas;

    const x = (lon * 20037508.34) / 180;
    const y =
      ((Math.log(Math.tan(((90 + lat) * Math.PI) / 360)) / (Math.PI / 180)) *
        20037508.34) /
      180;
    const coordsProjected = [x, y];

    map.getView().setCenter(coordsProjected);
    map.getView().setZoom(10);
    map.renderSync();

    const pixel = map.getPixelFromCoordinate(coordsProjected);
    if (!pixel)
      throw new Error(`Pixel null para coordenada: ${coordsGeograficas}`);

    const viewport = map.getViewport();
    const rect = viewport.getBoundingClientRect();

    const pointerEvent = new PointerEvent("pointermove", {
      clientX: rect.left + pixel[0],
      clientY: rect.top + pixel[1],
      bubbles: true,
      cancelable: true,
    });

    viewport.dispatchEvent(pointerEvent);

    cy.wait(500);
  });
});

Cypress.Commands.add("ASSociar", (UM, Plat) => {
  cy.get("body").then(($body) => {
    if (!$body.find('label:contains("Comando")').length) {
      cy.get('button[title="Central de Comandos"]', { timeout: 5000 })
        .should("be.visible")
        .click();
    }
  });

  cy.contains("label", "Comando", { timeout: 2000 })
    .parent()
    .find(".ss-field, .ss-input")
    .first()
    .click();

  cy.get(".ss-option").contains("Associar (ASS)").click();

  cy.contains("label", "Variação")
    .parent()
    .find("select")
    .select("ASSOC_PLATAFORMA");

  cy.contains("label", "Criar UM").click();

  cy.contains("label", "Nome da UM").parent().find("input").clear().type(UM);

  cy.contains("label", "Plataformas").parent().find("select").select(Plat);

  cy.contains("button", "Enviar Comando").should("be.visible").click();

  cy.contains("Comando enviado com sucesso!", { timeout: 10000 }).should(
    "be.visible",
  );
});

Cypress.Commands.add("ASSociar", (UM, Plat) => {
  cy.get("body").then(($body) => {
    if (!$body.find('label:contains("Comando")').length) {
      cy.get('button[title="Central de Comandos"]', { timeout: 5000 })
        .should("be.visible")
        .click();
    }
  });

  cy.contains("label", "Comando", { timeout: 2000 })
    .parent()
    .find(".ss-field, .ss-input")
    .first()
    .click();

  cy.get(".ss-option").contains("Associar (ASS)").click();

  cy.contains("label", "Variação")
    .parent()
    .find("select")
    .select("ASSOC_PLATAFORMA");

  cy.contains("label", "Criar UM").click();

  cy.contains("label", "Nome da UM").parent().find("input").clear().type(UM);

  cy.contains("label", "Plataformas").parent().find("select").select(Plat);

  cy.contains("button", "Enviar Comando").should("be.visible").click();

  cy.contains("Comando enviado com sucesso!", { timeout: 10000 }).should(
    "be.visible",
  );
});

Cypress.Commands.add("REPOsicionar",(UM, LatG, LatM, LatS, DirLat, LonG, LonM, LonS, DirLon) => {
    cy.get("body").then(($body) => {
      if (!$body.find('label:contains("Comando")').length) {
        cy.get('button[title="Central de Comandos"]', { timeout: 5000 })
          .should("be.visible")
          .click();
      }
    });

    cy.contains("label", "Comando", { timeout: 2000 })
      .parent()
      .find(".ss-field, .ss-input")
      .first()
      .click();

    cy.get(".ss-option").contains("Reposicionar (REPO)").click();

    cy.contains("label", "Variação")
      .parent()
      .find("select")
      .select("REPO_UM_POS");

    cy.contains("label", "Unidade de Movimento")
      .parent()
      .find("select")
      .select(UM);

    cy.contains("label", "Latitude")
      .parent()
      .within(() => {
        cy.get(".dms-input").eq(0).as("latGrau");
        cy.get(".dms-input").eq(1).as("latMin");
        cy.get(".dms-input").eq(2).as("latSeg");
        cy.get("select").as("latDir");
      });

    cy.get("@latGrau").clear();
    cy.get("@latGrau").type(LatG);

    cy.get("@latMin").clear();
    cy.get("@latMin").type(LatM);

    cy.get("@latSeg").clear();
    cy.get("@latSeg").type(LatS);

    cy.get("@latDir").select(DirLat);

    cy.contains("label", "Longitude")
      .parent()
      .within(() => {
        cy.get(".dms-input").eq(0).as("lonGrau");
        cy.get(".dms-input").eq(1).as("lonMin");
        cy.get(".dms-input").eq(2).as("lonSeg");
        cy.get("select").as("lonDir");
      });

    cy.get("@lonGrau").clear();
    cy.get("@lonGrau").type(LonG);

    cy.get("@lonMin").clear();
    cy.get("@lonMin").type(LonM);

    cy.get("@lonSeg").clear();
    cy.get("@lonSeg").type(LonS);

    cy.get("@lonDir").select(DirLon);

    cy.contains("button", "Enviar Comando").should("be.visible").click();

    cy.wait(500);
  },
);

Cypress.Commands.add("MOVImentar", (UM, Rumo, Veloc) => {
  cy.get("body").then(($body) => {
    if (!$body.find('label:contains("Comando")').length) {
      cy.get('button[title="Central de Comandos"]', { timeout: 5000 })
        .should("be.visible")
        .click();
    }
  });

  cy.contains("label", "Comando", { timeout: 2000 })
    .parent()
    .find(".ss-field, .ss-input")
    .first()
    .click();

  cy.get(".ss-option").contains("Movimentar (MOVI)").click();

  cy.contains("label", "Variação").parent().find("select").select("MOVI_UM");

  cy.contains("label", "Unidade de Movimento")
    .parent()
    .find("select")
    .select(UM);

  cy.contains("label", "Rumo (0° – 360°)")
    .parent()
    .find('input[type="number"]')
    .clear()
    .type(Rumo);

  cy.contains("label", "Velocidade de Avanço (nós)")
    .parent()
    .find("input")
    .clear()
    .type(Veloc);

  cy.contains("button", "Enviar Comando").should("be.visible").click();

  cy.contains("Comando enviado com sucesso!", { timeout: 2000 }).should(
    "be.visible",
  );
});

Cypress.Commands.add("ATRacar", (Base, UM) => {
  cy.get("body").then(($body) => {
    if (!$body.find('label:contains("Comando")').length) {
      cy.get('button[title="Central de Comandos"]', { timeout: 5000 })
        .should("be.visible")
        .click();
    }
  });

  cy.contains("label", "Comando", { timeout: 2000 })
    .parent()
    .find(".ss-field, .ss-input")
    .first()
    .click();

  cy.get(".ss-option").contains("Atracar (ATR)").click();

  cy.contains("label", "Variação")
    .parent()
    .find("select")
    .select("ATRACAR_UM_BASE");

  cy.contains("label", "Base")
  .parent()
  .find("select")
  .select(Base);

  cy.contains("label", "Unidade de Movimento")
    .parent()
    .find("select")
    .select(UM);

  cy.contains("button", "Enviar Comando").should("be.visible").click();

  cy.wait(500);
});

Cypress.Commands.add("DEColar", (Base, UM, Plat, Perfil_Voo) => {
  cy.get("body").then(($body) => {
    if (!$body.find('label:contains("Comando")').length) {
      cy.get('button[title="Central de Comandos"]', { timeout: 5000 })
        .should("be.visible")
        .click();
    }
  });

  cy.contains("label", "Comando", { timeout: 2000 })
    .parent()
    .find(".ss-field, .ss-input")
    .first()
    .click();

  cy.get(".ss-option").contains("Decolar (DEC)").click();

  cy.contains("label", "Variação")
    .parent()
    .find("select")
    .select("DECOLAR_AERO_BASE_NOVA_UM");

  cy.contains("label", "Base").parent().find("select").select(Base);

  cy.contains("label", "Nome da UM").parent().find("input").type(UM);

  cy.contains("label", "Plataforma Aérea").parent().find("select").select(Plat);

  cy.contains("label", "Perfil de vôo")
    .parent()
    .find("select")
    .select(Perfil_Voo);

  cy.contains("button", "Enviar Comando").should("be.visible").click();
  cy.wait(1000);
});

Cypress.Commands.add("POUsar", (UM, Base) => {
  cy.get("body").then(($body) => {
    if (!$body.find('label:contains("Comando")').length) {
      cy.get('button[title="Central de Comandos"]', { timeout: 5000 })
        .should("be.visible")
        .click();
    }
  });

  cy.contains("label", "Comando", { timeout: 2000 })
    .parent()
    .find(".ss-field, .ss-input")
    .first()
    .click();

  cy.get(".ss-option").contains("Pousar (POU)").click();

  cy.contains("label", "Variação")
    .parent()
    .find("select")
    .select("POUSAR_UM_BASE");

  cy.contains("label", "Unid. Movimento Aérea")
    .parent()
    .find("select")
    .select(UM);

  cy.contains("label", "Base").parent().find("select").select(Base);

  cy.contains("button", "Enviar Comando").should("be.visible").click();

  cy.wait(500);
});

Cypress.Commands.add("FiltarCenario", (Partido, TiposElementos) => {
  cy.get("body").then(($body) => {
    if (!$body.find('button:title("Filtrar")').length) {
      cy.get('button[title="Filtrar"]', { timeout: 2000 })
        .should("be.visible")
        .click();
    }
  });

  cy.get(".filter-check-row").contains("span", TiposElementos[1]).click();
  cy.wait(2000);
  cy.get(".filter-check-row").contains("span", TiposElementos[2]).click();
  cy.wait(2000);

  cy.get(".filter-check-row").contains("span", Partido[0]).click();
  cy.wait(2000);

  cy.get(".filter-check-row").contains("span", Partido[1]).click();
  cy.wait(2000);

  cy.get(".filter-check-row").contains("span", Partido[2]).click();
  cy.wait(2000);

  cy.get(".filter-check-row").contains("span", TiposElementos[0]).click();
  cy.wait(2000);
  cy.get(".filter-check-row").contains("span", TiposElementos[2]).click();
  cy.wait(2000);
  cy.get(".filter-check-row").contains("span", TiposElementos[1]).click();
  cy.wait(2000);
  cy.get(".filter-check-row").contains("span", TiposElementos[2]).click();

  cy.wait(500);
});
