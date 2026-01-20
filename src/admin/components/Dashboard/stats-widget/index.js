import React, { useState, useEffect } from 'react';
import { Box } from '@strapi/design-system/Box';
import { Typography } from '@strapi/design-system/Typography';
import { Grid, GridItem } from '@strapi/design-system/Grid';
import { Card } from '@strapi/design-system/Card';
import { Loader } from '@strapi/design-system/Loader';
import { Flex } from '@strapi/design-system/Flex';

const StatsWidget = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/stats');
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error('Erreur lors du chargement des statistiques:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <Box padding={4}>
        <Loader>Chargement des statistiques...</Loader>
      </Box>
    );
  }

  if (!stats) {
    return (
      <Box padding={4}>
        <Typography>Impossible de charger les statistiques</Typography>
      </Box>
    );
  }

  return (
    <Box padding={4}>
      <Grid gap={4}>
        <GridItem col={12} s={6} xs={12}>
          <Card padding={4}>
            <Typography variant="beta">Statistiques des Articles</Typography>
            <Box paddingTop={4}>
              <Grid gap={4}>
                <GridItem col={6} s={6} xs={12}>
                  <Box padding={3} background="neutral100" hasRadius>
                    <Typography variant="delta">Total</Typography>
                    <Typography variant="alpha">{stats.articles.total}</Typography>
                  </Box>
                </GridItem>
                <GridItem col={6} s={6} xs={12}>
                  <Box padding={3} background="primary100" hasRadius>
                    <Typography variant="delta">Publiés</Typography>
                    <Typography variant="alpha" textColor="primary600">
                      {stats.articles.published}
                    </Typography>
                  </Box>
                </GridItem>
                <GridItem col={6} s={6} xs={12}>
                  <Box padding={3} background="warning100" hasRadius>
                    <Typography variant="delta">Brouillons</Typography>
                    <Typography variant="alpha" textColor="warning600">
                      {stats.articles.drafts}
                    </Typography>
                  </Box>
                </GridItem>
                <GridItem col={6} s={6} xs={12}>
                  <Box padding={3} background="success100" hasRadius>
                    <Typography variant="delta">Moyenne par jour</Typography>
                    <Typography variant="alpha" textColor="success600">
                      {stats.articles.avgPerDay.toFixed(1)}
                    </Typography>
                  </Box>
                </GridItem>
              </Grid>
            </Box>
          </Card>
        </GridItem>
        
        <GridItem col={12} s={6} xs={12}>
          <Card padding={4}>
            <Typography variant="beta">Statistiques des Médias</Typography>
            <Box paddingTop={4}>
              <Grid gap={4}>
                <GridItem col={6} s={6} xs={12}>
                  <Box padding={3} background="neutral100" hasRadius>
                    <Typography variant="delta">Total</Typography>
                    <Typography variant="alpha">{stats.media.total}</Typography>
                  </Box>
                </GridItem>
                <GridItem col={6} s={6} xs={12}>
                  <Box padding={3} background="secondary100" hasRadius>
                    <Typography variant="delta">Images</Typography>
                    <Typography variant="alpha" textColor="secondary600">
                      {stats.media.images}
                    </Typography>
                  </Box>
                </GridItem>
                <GridItem col={6} s={6} xs={12}>
                  <Box padding={3} background="danger100" hasRadius>
                    <Typography variant="delta">Vidéos</Typography>
                    <Typography variant="alpha" textColor="danger600">
                      {stats.media.videos}
                    </Typography>
                  </Box>
                </GridItem>
                <GridItem col={6} s={6} xs={12}>
                  <Box padding={3} background="success100" hasRadius>
                    <Typography variant="delta">Taille totale</Typography>
                    <Typography variant="alpha" textColor="success600">
                      {stats.media.totalSize}
                    </Typography>
                  </Box>
                </GridItem>
              </Grid>
            </Box>
          </Card>
        </GridItem>
      </Grid>
    </Box>
  );
};

export default StatsWidget;
