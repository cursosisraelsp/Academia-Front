#!/bin/bash

# Verificar que estamos dentro de un repositorio Git
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    echo '{"error": "No es un repositorio Git válido"}' >&2
    exit 1
fi

archivos_json=()

# Procesar los archivos detectados por git status -uall
while read -r status archivo; do
    # Limpiar comillas iniciales/finales si el nombre contiene espacios
    archivo=$(echo "$archivo" | sed 's/^"//;s/"$//')

    if [ -f "$archivo" ]; then
        # Extraer metadatos con stat y formatear la fecha a ISO-8601 UTC
        FECHA_ISO=$(date -u -d "@$(stat -c %Y "$archivo")" "+%Y-%m-%dT%H:%M:%SZ")
        TAMANO_BYTES=$(stat -c %s "$archivo")
        PERMISOS_OCTAL=$(stat -c %a "$archivo")
        PROPIETARIO=$(stat -c %U "$archivo")

        # Construir el objeto JSON para este archivo
        # Escapamos las comillas dobles en el nombre del archivo para prevenir JSON inválido
        archivo_escapado=$(echo "$archivo" | sed 's/"/\\"/g')
        
        objeto=$(cat <<EOF
    {
      "path": "$archivo_escapado",
      "status": "$status",
      "size_bytes": $TAMANO_BYTES,
      "permissions": "$PERMISOS_OCTAL",
      "owner": "$PROPIETARIO",
      "modified_at": "$FECHA_ISO"
    }
EOF
)
        archivos_json+=("$objeto")
    fi
done < <(git status -uall --porcelain)

# Unir los elementos del arreglo Bash separados por comas
IFS=','
echo "["
echo "${archivos_json[*]}"
echo "]"