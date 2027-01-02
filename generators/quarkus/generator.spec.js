import { beforeAll, describe, expect, it } from 'vitest';

import { defaultHelpers as helpers, fromMatrix, result } from 'generator-jhipster/testing';

const SUB_GENERATOR = 'quarkus';
const SUB_GENERATOR_NAMESPACE = `jhipster-quarkus:${SUB_GENERATOR}`;

describe('SubGenerator quarkus of quarkus JHipster blueprint', () => {
    describe('run', () => {
        beforeAll(async function () {
            await helpers
                .run(SUB_GENERATOR_NAMESPACE)
                .withJHipsterConfig()
                .withOptions({
                    ignoreNeedlesError: true,
                })
                .withJHipsterGenerators()
                .withConfiguredBlueprint()
                .withBlueprintConfig();
        });

        it('should succeed', () => {
            expect(result.getStateSnapshot()).toMatchSnapshot();
        });
    });

    Object.entries({
        mysql: { generated: '@GeneratedValue(strategy = GenerationType.IDENTITY)', missing: '@SequenceGenerator' },
        mariadb: { generated: '@SequenceGenerator(name = "sequenceGenerator")', missing: 'GenerationType.IDENTITY' },
        postgresql: { generated: '@SequenceGenerator(name = "sequenceGenerator")', missing: 'GenerationType.IDENTITY' },
    }).forEach(([prodDatabaseType, { generated, missing }]) => {
        describe(`id generation with ${prodDatabaseType}`, () => {
            const entityFiles = ['src/main/java/com/mycompany/myapp/domain/Foo.java', 'src/main/java/com/mycompany/myapp/domain/User.java'];

            beforeAll(async function () {
                await helpers
                    .run(SUB_GENERATOR_NAMESPACE)
                    .withJHipsterConfig({ devDatabaseType: prodDatabaseType, prodDatabaseType }, [
                        { name: 'Foo', fields: [{ fieldName: 'name', fieldType: 'String' }] },
                    ])
                    .withOptions({
                        ignoreNeedlesError: true,
                    })
                    .withJHipsterGenerators()
                    .withConfiguredBlueprint()
                    .withBlueprintConfig();
            });

            it('should generate the ids as the Liquibase changelog expects', () => {
                entityFiles.forEach(file => {
                    result.assertFileContent(file, generated);
                    result.assertNoFileContent(file, missing);
                });
            });
        });
    });

    Object.entries(
        fromMatrix({ applicationType: ['gateway', 'microservice'], authenticationType: ['jwt', 'oauth2'], buildTool: ['maven', 'gradle'] }),
    ).forEach(([name, config]) => {
        describe(`run with ${name} and mongodb`, () => {
            beforeAll(async function () {
                await helpers
                    .run(SUB_GENERATOR_NAMESPACE)
                    .withJHipsterConfig({
                        databaseType: 'mongodb',
                        ...config,
                    })
                    .withOptions({
                        ignoreNeedlesError: true,
                    })
                    .withJHipsterGenerators()
                    .withConfiguredBlueprint()
                    .withBlueprintConfig();
            });

            it('should succeed', () => {
                expect(result.getStateSnapshot()).toMatchSnapshot();
            });
        });
    });

    describe('with some entities', () => {
        beforeAll(async function () {
            await helpers
                .run(SUB_GENERATOR_NAMESPACE)
                .withJHipsterConfig(
                    {
                        creationTimestamp: 1596513172471,
                    },
                    [
                        {
                            name: 'Entity',
                            dto: 'mapstruct',
                            fields: [
                                {
                                    fieldName: 'name',
                                    fieldType: 'String',
                                },
                            ],
                        },
                    ],
                )
                .withOptions({
                    reproducible: true,
                    ignoreNeedlesError: true,
                })
                .withJHipsterGenerators()
                .withConfiguredBlueprint()
                .withBlueprintConfig();
        });

        it('should succeed', () => {
            expect(result.getStateSnapshot()).toMatchSnapshot();
        });
    });
});
