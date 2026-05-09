export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      citas: {
        Row: {
          created_at: string | null
          estatus: string | null
          fecha: string
          hora: string
          id: string
          medico_id: string | null
          motivo: string | null
          notas: string | null
          paciente_id: string | null
        }
        Insert: {
          created_at?: string | null
          estatus?: string | null
          fecha: string
          hora: string
          id?: string
          medico_id?: string | null
          motivo?: string | null
          notas?: string | null
          paciente_id?: string | null
        }
        Update: {
          created_at?: string | null
          estatus?: string | null
          fecha?: string
          hora?: string
          id?: string
          medico_id?: string | null
          motivo?: string | null
          notas?: string | null
          paciente_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "citas_medico_id_fkey"
            columns: ["medico_id"]
            isOneToOne: false
            referencedRelation: "medicos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "citas_paciente_id_fkey"
            columns: ["paciente_id"]
            isOneToOne: false
            referencedRelation: "pacientes"
            referencedColumns: ["id"]
          },
        ]
      }
      consultas: {
        Row: {
          altura: number | null
          analisis: string | null
          cita_id: string | null
          created_at: string | null
          diagnostico: string | null
          expediente_id: string | null
          id: string
          medico_id: string | null
          motivo_consulta: string | null
          objetivo: string | null
          peso: number | null
          plan: string | null
          presion_arterial: string | null
          subjetivo: string | null
          temperatura: number | null
          tratamiento: string | null
        }
        Insert: {
          altura?: number | null
          analisis?: string | null
          cita_id?: string | null
          created_at?: string | null
          diagnostico?: string | null
          expediente_id?: string | null
          id?: string
          medico_id?: string | null
          motivo_consulta?: string | null
          objetivo?: string | null
          peso?: number | null
          plan?: string | null
          presion_arterial?: string | null
          subjetivo?: string | null
          temperatura?: number | null
          tratamiento?: string | null
        }
        Update: {
          altura?: number | null
          analisis?: string | null
          cita_id?: string | null
          created_at?: string | null
          diagnostico?: string | null
          expediente_id?: string | null
          id?: string
          medico_id?: string | null
          motivo_consulta?: string | null
          objetivo?: string | null
          peso?: number | null
          plan?: string | null
          presion_arterial?: string | null
          subjetivo?: string | null
          temperatura?: number | null
          tratamiento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "consultas_cita_id_fkey"
            columns: ["cita_id"]
            isOneToOne: false
            referencedRelation: "citas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultas_expediente_id_fkey"
            columns: ["expediente_id"]
            isOneToOne: false
            referencedRelation: "expedientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultas_medico_id_fkey"
            columns: ["medico_id"]
            isOneToOne: false
            referencedRelation: "medicos"
            referencedColumns: ["id"]
          },
        ]
      }
      expedientes: {
        Row: {
          created_at: string | null
          id: string
          numero_expediente: string
          paciente_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          numero_expediente: string
          paciente_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          numero_expediente?: string
          paciente_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expedientes_paciente_id_fkey"
            columns: ["paciente_id"]
            isOneToOne: true
            referencedRelation: "pacientes"
            referencedColumns: ["id"]
          },
        ]
      }
      facturas: {
        Row: {
          cita_id: string | null
          created_at: string | null
          estatus: string | null
          folio: string | null
          id: string
          iva: number
          metodo_pago: string
          paciente_id: string | null
          pdf_url: string | null
          subtotal: number
          total: number
          uuid_fiscal: string | null
          xml_url: string | null
        }
        Insert: {
          cita_id?: string | null
          created_at?: string | null
          estatus?: string | null
          folio?: string | null
          id?: string
          iva: number
          metodo_pago: string
          paciente_id?: string | null
          pdf_url?: string | null
          subtotal: number
          total: number
          uuid_fiscal?: string | null
          xml_url?: string | null
        }
        Update: {
          cita_id?: string | null
          created_at?: string | null
          estatus?: string | null
          folio?: string | null
          id?: string
          iva?: number
          metodo_pago?: string
          paciente_id?: string | null
          pdf_url?: string | null
          subtotal?: number
          total?: number
          uuid_fiscal?: string | null
          xml_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "facturas_cita_id_fkey"
            columns: ["cita_id"]
            isOneToOne: false
            referencedRelation: "citas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facturas_paciente_id_fkey"
            columns: ["paciente_id"]
            isOneToOne: false
            referencedRelation: "pacientes"
            referencedColumns: ["id"]
          },
        ]
      }
      medicos: {
        Row: {
          activo: boolean | null
          cedula_profesional: string
          consultorio: string | null
          created_at: string | null
          especialidad: string
          horario_fin: string | null
          horario_inicio: string | null
          id: string
          usuario_id: string | null
        }
        Insert: {
          activo?: boolean | null
          cedula_profesional: string
          consultorio?: string | null
          created_at?: string | null
          especialidad: string
          horario_fin?: string | null
          horario_inicio?: string | null
          id?: string
          usuario_id?: string | null
        }
        Update: {
          activo?: boolean | null
          cedula_profesional?: string
          consultorio?: string | null
          created_at?: string | null
          especialidad?: string
          horario_fin?: string | null
          horario_inicio?: string | null
          id?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "medicos_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: true
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      notificaciones: {
        Row: {
          created_at: string | null
          enviado: boolean | null
          id: string
          mensaje: string | null
          tipo: string | null
          titulo: string | null
          usuario_id: string | null
        }
        Insert: {
          created_at?: string | null
          enviado?: boolean | null
          id?: string
          mensaje?: string | null
          tipo?: string | null
          titulo?: string | null
          usuario_id?: string | null
        }
        Update: {
          created_at?: string | null
          enviado?: boolean | null
          id?: string
          mensaje?: string | null
          tipo?: string | null
          titulo?: string | null
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notificaciones_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      pacientes: {
        Row: {
          alergias: string | null
          contacto_emergencia: string | null
          created_at: string | null
          curp: string | null
          direccion: string | null
          enfermedades_cronicas: string | null
          fecha_nacimiento: string | null
          id: string
          sexo: string | null
          telefono_emergencia: string | null
          tipo_sangre: string | null
          usuario_id: string | null
        }
        Insert: {
          alergias?: string | null
          contacto_emergencia?: string | null
          created_at?: string | null
          curp?: string | null
          direccion?: string | null
          enfermedades_cronicas?: string | null
          fecha_nacimiento?: string | null
          id?: string
          sexo?: string | null
          telefono_emergencia?: string | null
          tipo_sangre?: string | null
          usuario_id?: string | null
        }
        Update: {
          alergias?: string | null
          contacto_emergencia?: string | null
          created_at?: string | null
          curp?: string | null
          direccion?: string | null
          enfermedades_cronicas?: string | null
          fecha_nacimiento?: string | null
          id?: string
          sexo?: string | null
          telefono_emergencia?: string | null
          tipo_sangre?: string | null
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pacientes_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: true
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      pagos: {
        Row: {
          created_at: string | null
          estatus: string | null
          factura_id: string | null
          id: string
          monto: number
          stripe_payment_intent: string | null
        }
        Insert: {
          created_at?: string | null
          estatus?: string | null
          factura_id?: string | null
          id?: string
          monto: number
          stripe_payment_intent?: string | null
        }
        Update: {
          created_at?: string | null
          estatus?: string | null
          factura_id?: string | null
          id?: string
          monto?: number
          stripe_payment_intent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pagos_factura_id_fkey"
            columns: ["factura_id"]
            isOneToOne: false
            referencedRelation: "facturas"
            referencedColumns: ["id"]
          },
        ]
      }
      receta_medicamentos: {
        Row: {
          dosis: string | null
          duracion: string | null
          frecuencia: string | null
          id: string
          medicamento: string
          receta_id: string | null
        }
        Insert: {
          dosis?: string | null
          duracion?: string | null
          frecuencia?: string | null
          id?: string
          medicamento: string
          receta_id?: string | null
        }
        Update: {
          dosis?: string | null
          duracion?: string | null
          frecuencia?: string | null
          id?: string
          medicamento?: string
          receta_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "receta_medicamentos_receta_id_fkey"
            columns: ["receta_id"]
            isOneToOne: false
            referencedRelation: "recetas"
            referencedColumns: ["id"]
          },
        ]
      }
      recetas: {
        Row: {
          consulta_id: string | null
          created_at: string | null
          id: string
          indicaciones: string | null
        }
        Insert: {
          consulta_id?: string | null
          created_at?: string | null
          id?: string
          indicaciones?: string | null
        }
        Update: {
          consulta_id?: string | null
          created_at?: string | null
          id?: string
          indicaciones?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recetas_consulta_id_fkey"
            columns: ["consulta_id"]
            isOneToOne: true
            referencedRelation: "consultas"
            referencedColumns: ["id"]
          },
        ]
      }
      usuarios: {
        Row: {
          activo: boolean | null
          apellido_materno: string | null
          apellido_paterno: string
          creado_por: string | null
          created_at: string | null
          email: string
          id: string
          nombre: string
          rol: string
          telefono: string | null
        }
        Insert: {
          activo?: boolean | null
          apellido_materno?: string | null
          apellido_paterno: string
          creado_por?: string | null
          created_at?: string | null
          email: string
          id: string
          nombre: string
          rol?: string
          telefono?: string | null
        }
        Update: {
          activo?: boolean | null
          apellido_materno?: string | null
          apellido_paterno?: string
          creado_por?: string | null
          created_at?: string | null
          email?: string
          id?: string
          nombre?: string
          rol?: string
          telefono?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "usuarios_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const
