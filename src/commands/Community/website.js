import { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { fragmnConfig } from '../../config/fragmn.js';

const WEBSITE_URL = 'https://onyx.mn';

function buildWebsiteEmbed() {
  return new EmbedBuilder()
    .setColor(fragmnConfig.accentColor)
    .setTitle('🌐 ONYX.MN — АЛБАН ЁСНЫ ВЭБСАЙТ')
    .setURL(WEBSITE_URL)
    .setDescription('ONYX.MN вебсайтын үндсэн хэсгүүд болон хэрэгтэй холбоосууд.')
    .addFields(
      {
        name: '🎮 Player',
        value: [
          '[My profile](https://onyx.mn/me)',
          '[Rank](https://onyx.mn/leaderboard)',
          '[Skin changer](https://onyx.mn/skins)',
          '[Clan](https://onyx.mn/clans)',
          '[Ban list](https://onyx.mn/bans)',
        ].join('\\n'),
        inline: true,
      },
      {
        name: '🌐 Community',
        value: [
          '[News](https://onyx.mn/news)',
          '[Cases](https://onyx.mn/cases)',
          '[Staff](https://onyx.mn/rules#staff)',
          '[Content Creator болох](https://onyx.mn/apply?k=creator)',
        ].join('\\n'),
        inline: true,
      },
      {
        name: '🛟 Support',
        value: [
          '[Ticket, report, appeal](https://onyx.mn/support)',
          '[FAQ](https://onyx.mn/rules#faq)',
          '[Rules](https://onyx.mn/rules)',
          '[Staff apply](https://onyx.mn/apply)',
        ].join('\\n'),
        inline: true,
      },
    )
    .setFooter({ text: 'ONYX.MN • Албан ёсны вебсайт' })
    .setTimestamp();
}

export default {
  data: new SlashCommandBuilder()
    .setName('website')
    .setDescription('ONYX.MN-ийн албан ёсны вебсайтын холбоосыг харуулна'),

  async prefixExecute(interaction) {
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel('Visit Website')
        .setStyle(ButtonStyle.Link)
        .setURL(WEBSITE_URL)
        .setEmoji('🌐')
    );

    return interaction.reply({
      embeds: [buildWebsiteEmbed()],
      components: [row],
      allowedMentions: { parse: [] },
    });
  },

  async execute(interaction) {
    if (!interaction.inGuild()) {
      return interaction.reply({
        content: 'Энэ командыг ONYX.MN Discord серверт ашиглана уу.',
        ephemeral: true,
      });
    }

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel('Visit Website')
        .setStyle(ButtonStyle.Link)
        .setURL(WEBSITE_URL)
        .setEmoji('🌐')
    );

    return interaction.reply({
      embeds: [buildWebsiteEmbed()],
      components: [row],
      allowedMentions: { parse: [] },
    });
  },
};
