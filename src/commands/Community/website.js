import { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { fragmnConfig } from '../../config/fragmn.js';

const WEBSITE_URL = 'https://onyx.mn';

function buildWebsiteEmbed() {
  return new EmbedBuilder()
    .setColor(fragmnConfig.accentColor)
    .setTitle('🌐 ONYX.MN — АЛБАН ЁСНЫ ВЭБСАЙТ')
    .setURL(WEBSITE_URL)
    .setDescription(
      'ONYX.MN-ийн албан ёсны вебсайтаар зочлоорой.\n\n' +
      '**Вебсайтын хэсгүүд**\n' +
      '• Play\n' +
      '• Skin Changer\n' +
      '• Shop\n' +
      '• Clans\n' +
      '• Leaderboard\n' +
      '• Matches\n' +
      '• Staff\n' +
      '• Fair play\n' +
      '• Guide\n' +
      '• Terms of Service\n' +
      '• Admin\n' +
      '• Discord'
    )
    .addFields({
      name: '🔗 Албан ёсны вебсайт',
      value: '[https://onyx.mn](https://onyx.mn)',
      inline: false,
    })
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
