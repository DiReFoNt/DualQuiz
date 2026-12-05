import {Module} from '@nestjs/common';
import {ConfigModule, ConfigService} from '@nestjs/config';
import {TypeOrmModule, TypeOrmModuleOptions} from '@nestjs/typeorm';


@Module({
    imports: [
        ConfigModule.forRoot({}),
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: (configService: ConfigService) : TypeOrmModuleOptions => ({
                type: 'postgres',
                host: configService.get<string>('DB_HOST'),
                port: parseInt(<string>configService.get<string>('DB_PORT')),
                username: configService.get<string>('DB_USER'),
                password: configService.get<string>('DB_PASSWORD'),
                database: configService.get<string>('DB_NAME'),
                entities: [__dirname + '/../**/*.entity{.ts,.js}'],
            }),
            inject: [ConfigService]
        })
    ]
})
export class AppModule {
}


