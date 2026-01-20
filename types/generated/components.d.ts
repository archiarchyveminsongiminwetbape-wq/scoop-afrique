import type { Schema, Struct } from '@strapi/strapi';

export interface ReseauxSociauxReseauxSociaux extends Struct.ComponentSchema {
  collectionName: 'reseaux_sociaux';
  info: {
    description: "Liens vers les profils sociaux d'un auteur";
    displayName: 'R\u00E9seaux Sociaux';
  };
  attributes: {
    plateforme: Schema.Attribute.Enumeration<
      [
        'facebook',
        'twitter',
        'linkedin',
        'instagram',
        'youtube',
        'tiktok',
        'site_web',
      ]
    > &
      Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface VideoVideo extends Struct.ComponentSchema {
  collectionName: 'videos';
  info: {
    description: 'Composant pour int\u00E9grer des vid\u00E9os dans les articles';
    displayName: 'Vid\u00E9o';
    icon: 'play-circle';
  };
  attributes: {
    description: Schema.Attribute.Text;
    duree: Schema.Attribute.String;
    miniature: Schema.Attribute.Media<'images'>;
    titre: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<
      ['youtube', 'vimeo', 'dailymotion', 'other']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'youtube'>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'reseaux-sociaux.reseaux-sociaux': ReseauxSociauxReseauxSociaux;
      'video.video': VideoVideo;
    }
  }
}
