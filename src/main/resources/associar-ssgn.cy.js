describe('SSGN -> SSJG | ASSociar', () => {

  it('Prepara o comando Id_MSS 2', () => {

    cy.fixture('comandos-ssgn.json').then((dados) => {

      const registro = dados.SSGN_Comando.find(
        item => item.Id_MSS === 2
      );

      expect(registro).to.exist;
      expect(registro.StatusComando).to.eq('EX');

      const xml = registro.ComandoXML;

      // Extrai o nome do comando
      const comando = xml.match(
        /@Nm="(ASSociar)"/
      )?.[1];

      // Extrai a UM
      const um = xml.match(
        /@Nm="UM"[^>]*@VA="([^"]+)"/
      )?.[1];

      // Extrai as plataformas
      const plataformasTexto = xml.match(
        /@Nm="PLATaforma"[^>]*@VA="([^"]+)"/
      )?.[1];

      expect(comando).to.eq('ASSociar');
      expect(um).to.eq('306');
      expect(plataformasTexto).to.exist;

      const plataformas = plataformasTexto
        .split(';')
        .map(nome => nome.trim());

      cy.log(`Comando: ${comando}`);
      cy.log(`UM: ${um}`);
      cy.log(`Plataformas: ${plataformas.join(', ')}`);

      // O formulário deverá estar aberto.
      cy.get('.modal-comando-body')
        .should('be.visible')
        .within(() => {

          // Selecionar variação ASSOC_PLATAFORMA
          cy.get('select')
            .eq(0)
            .select('3');

          // Criar nova UM
          cy.get('input[type="radio"][value="criar"]')
            .check({ force: true });

          // Nome da UM
          cy.get('input[placeholder="Ex: UM_202"]')
            .clear()
            .type(um);

          // Selecionar plataformas pelo nome
          plataformas.forEach(nome => {

            cy.get('select')
              .eq(1)
              .find('option')
              .then($options => {

                const opcoes = [...$options].filter(
                  option =>
                    option.textContent
                      .split('—')[0]
                      .trim() === nome
                );

                expect(
                  opcoes.length,
                  `Plataforma ${nome}`
                ).to.eq(1);

                cy.get('select')
                  .eq(1)
                  .select(opcoes[0].value);

              });

            cy.get('.plataformas-selecionadas')
              .should('contain.text', nome);

          });

        });

      // Confirmar que o botão está disponível
      cy.get('.btn-enviar')
        .should('be.visible')
        .and('be.enabled');

      // PRIMEIRA ETAPA:
      // Ainda não enviamos o comando.
      // Vamos validar o preenchimento.

    });

  });

});