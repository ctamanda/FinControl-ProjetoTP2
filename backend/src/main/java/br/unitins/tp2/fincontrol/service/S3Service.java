package br.unitins.tp2.fincontrol.service;

import java.io.IOException;
import java.io.InputStream;

import org.eclipse.microprofile.config.inject.ConfigProperty;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.CreateBucketRequest;
import software.amazon.awssdk.services.s3.model.HeadBucketRequest;
import software.amazon.awssdk.services.s3.model.NoSuchBucketException;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

@ApplicationScoped
public class S3Service {

    private static final String BUCKET = "fincontrol-perfil";

    @Inject
    S3Client s3Client;

    @ConfigProperty(name = "quarkus.s3.endpoint-override", defaultValue = "http://localhost:9000")
    String endpoint;

    public void uploadFotoPerfil(InputStream arquivo, String emailUsuario) {
        garantirBucketExiste();

        try {
            byte[] bytes = arquivo.readAllBytes();
            String key = nomeArquivo(emailUsuario);

            PutObjectRequest request = PutObjectRequest.builder()
                    .bucket(BUCKET)
                    .key(key)
                    .contentType("image/jpeg")
                    .build();

            s3Client.putObject(request, RequestBody.fromBytes(bytes));
        } catch (IOException e) {
            throw new IllegalStateException("Erro ao ler arquivo de foto de perfil.", e);
        }
    }

    public String getUrlFoto(String emailUsuario) {
        return endpoint + "/" + BUCKET + "/" + nomeArquivo(emailUsuario);
    }

    private void garantirBucketExiste() {
        try {
            s3Client.headBucket(HeadBucketRequest.builder().bucket(BUCKET).build());
        } catch (NoSuchBucketException e) {
            s3Client.createBucket(CreateBucketRequest.builder().bucket(BUCKET).build());
        }
    }

    private static String nomeArquivo(String emailUsuario) {
        return emailUsuario.trim().toLowerCase() + ".jpg";
    }
}
