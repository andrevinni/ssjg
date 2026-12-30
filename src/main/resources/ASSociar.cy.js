describe("SSGN -> SSJG", () => {

  it("Executa ASSociar a partir do JSON", () => {

    cy.loginSSJG();

    cy.visit("http://localhost:5173/home");

    cy.fixture("comandos-ssgn.json").then((dados) => {

      const registro = dados.SSGN_Comando.find(
        item => item.Id_MSS === 2
      );

      expect(registro).to.exist;
      expect(registro.StatusComando).to.eq("EX");

      const xml = registro.ComandoXML;

      const comando = xml.match(
        /@Nm="(ASSociar)"/
      )?.[1];

      const um = xml.match(
        /@Nm="UM"[^>]*@VA="([^"]+)"/
      )?.[1];

      const plataforma = xml.match(
        /@Nm="PLATaforma"[^>]*@VA="([^"]+)"/
      )?.[1];

      expect(comando).to.eq("ASSociar");
      expect(um).to.exist;
      expect(plataforma).to.exist;

      cy.log(`UM: ${um}`);
      cy.log(`Plataforma: ${plataforma}`);

      cy.ASSociar(um, plataforma);

    });

  });

});
